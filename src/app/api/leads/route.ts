import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { leads } from "@/db/schema";
import {
  formatLeadReference,
  leadSubmissionSchema,
} from "@/lib/lead-schema";
import {
  checkLeadRateLimit,
  getClientIp,
  hashClientIp,
} from "@/lib/rate-limit";
import { buildLeadNotificationEmail } from "@/lib/email-template";

export const dynamic = "force-dynamic";

const DEFAULT_TO_EMAIL = "info@cleansphereinnovation.in";
const DEFAULT_FROM_EMAIL = "CleanSphere AI CCTV <leads@cleansphereinnovation.in>";
const FALLBACK_FROM_EMAIL = "CleanSphere AI CCTV <onboarding@resend.dev>";
const MIN_HUMAN_SUBMIT_MS = 1200;

function isAuthorizedAdmin(request: Request): boolean {
  const configuredToken = process.env.ADMIN_API_TOKEN?.trim();
  if (!configuredToken) return false;
  const provided = request.headers.get("x-admin-token")?.trim();
  if (!provided) return false;
  const a = Buffer.from(configuredToken);
  const b = Buffer.from(provided);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const recentLeads = await db
      .select({
        id: leads.id,
        fullName: leads.fullName,
        workEmail: leads.workEmail,
        countryCode: leads.countryCode,
        phone: leads.phone,
        companyName: leads.companyName,
        cameraCount: leads.cameraCount,
        useCase: leads.useCase,
        utmSource: leads.utmSource,
        utmMedium: leads.utmMedium,
        utmCampaign: leads.utmCampaign,
        emailStatus: leads.emailStatus,
        resendMessageId: leads.resendMessageId,
        status: leads.status,
        createdAt: leads.createdAt,
      })
      .from(leads)
      .orderBy(desc(leads.createdAt))
      .limit(100);

    return NextResponse.json({ ok: true, leads: recentLeads });
  } catch (error) {
    console.error("[GET /api/leads] Failed to fetch leads:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to retrieve leads right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      { ok: false, error: "Request payload must be a JSON object." },
      { status: 400 }
    );
  }

  // Server-side honeypot & rapid bot-submit check (quietly returns 200 to deter probing)
  const maybeRecord = rawBody as Record<string, unknown>;
  const honeypotValue =
    typeof maybeRecord.website === "string" ? maybeRecord.website.trim() : "";
  if (honeypotValue.length > 0) {
    return NextResponse.json(
      {
        ok: true,
        leadRef: "CS-0000",
        message:
          "Thank you! Your CCTV audit request has been received. Our team will reach out shortly.",
      },
      { status: 200 }
    );
  }

  if (typeof maybeRecord.formStartedAt === "number") {
    const elapsedMs = Date.now() - maybeRecord.formStartedAt;
    if (elapsedMs >= 0 && elapsedMs < MIN_HUMAN_SUBMIT_MS) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please take a moment to review your details and submit again.",
        },
        { status: 400 }
      );
    }
  }

  // Validate input fields strictly with Zod
  const parsed = leadSubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const clientIp = getClientIp(request.headers);
  const ipHash = hashClientIp(clientIp);
  const userAgent = request.headers.get("user-agent")?.slice(0, 500) ?? null;

  // Enforce sliding-window rate limit (5 submissions per 15 min per IP hash)
  const rateLimit = await checkLeadRateLimit(ipHash);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many audit requests submitted from this network. Please wait a few minutes or email info@cleansphereinnovation.in directly.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  // Persist lead durably in PostgreSQL before triggering email notification
  const submittedAt = new Date();
  let insertedId: number;
  try {
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS "leads" (
        "id" serial PRIMARY KEY NOT NULL,
        "full_name" varchar(120) NOT NULL,
        "work_email" varchar(255) NOT NULL,
        "country_code" varchar(12) DEFAULT '+91' NOT NULL,
        "phone" varchar(32) NOT NULL,
        "company_name" varchar(160) NOT NULL,
        "camera_count" varchar(40) NOT NULL,
        "use_case" varchar(120) NOT NULL,
        "utm_source" varchar(120),
        "utm_medium" varchar(120),
        "utm_campaign" varchar(160),
        "utm_term" varchar(160),
        "utm_content" varchar(160),
        "gclid" varchar(180),
        "fbclid" varchar(180),
        "landing_url" text,
        "referrer" text,
        "ip_hash" varchar(64),
        "user_agent" text,
        "email_status" varchar(24) DEFAULT 'pending' NOT NULL,
        "resend_message_id" varchar(120),
        "email_error" text,
        "status" varchar(32) DEFAULT 'new' NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL
      );
    `);
    await db.execute(sql`CREATE INDEX IF NOT EXISTS "leads_created_at_idx" ON "leads" ("created_at");`);
    await db.execute(sql`CREATE INDEX IF NOT EXISTS "leads_ip_hash_created_idx" ON "leads" ("ip_hash", "created_at");`);
    await db.execute(sql`CREATE INDEX IF NOT EXISTS "leads_email_idx" ON "leads" ("work_email");`);

    const [inserted] = await db
      .insert(leads)
      .values({
        fullName: data.fullName,
        workEmail: data.workEmail,
        countryCode: data.countryCode,
        phone: data.phone,
        companyName: data.companyName,
        cameraCount: data.cameraCount,
        useCase: data.useCase,
        utmSource: data.utm_source ?? null,
        utmMedium: data.utm_medium ?? null,
        utmCampaign: data.utm_campaign ?? null,
        utmTerm: data.utm_term ?? null,
        utmContent: data.utm_content ?? null,
        gclid: data.gclid ?? null,
        fbclid: data.fbclid ?? null,
        landingUrl: data.landing_url ?? null,
        referrer: data.referrer ?? null,
        ipHash,
        userAgent,
        emailStatus: "pending",
        status: "new",
        createdAt: submittedAt,
      })
      .returning({ id: leads.id });

    if (!inserted) {
      throw new Error("Lead row was not returned after insert");
    }
    insertedId = inserted.id;
  } catch (error) {
    console.error("[POST /api/leads] Database insert failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not record your request right now. Please try again in a moment or write to info@cleansphereinnovation.in.",
      },
      { status: 500 }
    );
  }

  const leadRef = formatLeadReference(insertedId);

  // Dispatch formatted notification email strictly server-side using Resend SDK
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.LEADS_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  let emailDelivered = false;
  let resendMessageId: string | null = null;
  let emailErrorMessage: string | null = null;

  if (!apiKey) {
    emailErrorMessage = "RESEND_API_KEY is not configured on the server.";
    console.error(`[POST /api/leads] Lead #${leadRef}: ${emailErrorMessage}`);
  } else {
    const resend = new Resend(apiKey);
    const { subject, html, text } = buildLeadNotificationEmail({
      id: insertedId,
      fullName: data.fullName,
      workEmail: data.workEmail,
      countryCode: data.countryCode,
      phone: data.phone,
      companyName: data.companyName,
      cameraCount: data.cameraCount,
      useCase: data.useCase,
      utmSource: data.utm_source,
      utmMedium: data.utm_medium,
      utmCampaign: data.utm_campaign,
      utmTerm: data.utm_term,
      utmContent: data.utm_content,
      gclid: data.gclid,
      fbclid: data.fbclid,
      landingUrl: data.landing_url,
      referrer: data.referrer,
      submittedAt,
    });

    const attemptSend = async (sender: string) =>
      resend.emails.send({
        from: sender,
        to: [toEmail],
        replyTo: data.workEmail,
        subject,
        html,
        text,
        tags: [
          { name: "source", value: "ai_cctv_landing" },
          { name: "lead_ref", value: leadRef },
        ],
      });

    try {
      let result = await attemptSend(fromEmail);
      // Graceful fallback to onboarding@resend.dev if custom sender domain is unverified
      if (
        result.error &&
        fromEmail !== FALLBACK_FROM_EMAIL &&
        /domain|verify|verified|sender/i.test(result.error.message)
      ) {
        result = await attemptSend(FALLBACK_FROM_EMAIL);
      }

      if (result.error) {
        emailErrorMessage = result.error.message;
        console.error(
          `[POST /api/leads] Resend error for lead #${leadRef}:`,
          result.error.message
        );
      } else {
        emailDelivered = true;
        resendMessageId = result.data?.id ?? null;
      }
    } catch (err) {
      emailErrorMessage =
        err instanceof Error ? err.message : "Unknown Resend dispatch error.";
      console.error(
        `[POST /api/leads] Unexpected Resend exception for lead #${leadRef}:`,
        emailErrorMessage
      );
    }
  }

  // Record truthful email delivery outcome on the persisted DB lead
  try {
    await db
      .update(leads)
      .set({
        emailStatus: emailDelivered ? "sent" : apiKey ? "failed" : "skipped",
        resendMessageId,
        emailError: emailErrorMessage,
      })
      .where(eq(leads.id, insertedId));
  } catch (updateErr) {
    console.error(
      `[POST /api/leads] Failed to update emailStatus for lead #${leadRef}:`,
      updateErr
    );
  }

  return NextResponse.json(
    {
      ok: true,
      leadId: insertedId,
      leadRef,
      emailDelivered,
      message:
        "Thank you! Your CCTV audit request has been received. Our team will reach out shortly.",
    },
    { status: 201 }
  );
}
