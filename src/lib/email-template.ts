import { formatLeadReference, normalizeWhatsAppDigits } from "@/lib/lead-schema";

export interface LeadEmailData {
  id: number;
  fullName: string;
  workEmail: string;
  countryCode: string;
  phone: string;
  companyName: string;
  cameraCount: string;
  useCase: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  fbclid?: string;
  landingUrl?: string;
  referrer?: string;
  submittedAt: Date;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function formatIstTimestamp(date: Date): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
      hour12: true,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function buildRow(label: string, valueHtml: string, striped = false): string {
  const bg = striped ? "#f8fafc" : "#ffffff";
  return `
    <tr style="background-color:${bg};">
      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:13px;font-weight:600;color:#475569;width:36%;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:12px 16px;border-bottom:1px solid #e2e8f0;font-size:14px;color:#0f172a;vertical-align:top;word-break:break-word;">
        ${valueHtml}
      </td>
    </tr>
  `;
}

export function buildLeadNotificationEmail(data: LeadEmailData): {
  subject: string;
  html: string;
  text: string;
} {
  const ref = formatLeadReference(data.id);
  const fullPhoneDisplay = `${data.countryCode} ${data.phone}`.trim();
  const waDigits = normalizeWhatsAppDigits(data.countryCode, data.phone);
  const istTime = `${formatIstTimestamp(data.submittedAt)} IST`;
  const utcTime = data.submittedAt.toISOString();

  const subject = `New AI CCTV Lead: ${sanitizeHeaderText(data.companyName)} (${sanitizeHeaderText(data.cameraCount)})`;

  const leadRows = [
    buildRow("Reference ID", `<strong style="color:#0284c7;">#${escapeHtml(ref)}</strong>`, false),
    buildRow("Full Name", `<strong>${escapeHtml(data.fullName)}</strong>`, true),
    buildRow(
      "Work Email",
      `<a href="mailto:${encodeURIComponent(data.workEmail)}" style="color:#0284c7;text-decoration:none;font-weight:500;">${escapeHtml(data.workEmail)}</a>`,
      false
    ),
    buildRow(
      "Phone / WhatsApp",
      `<a href="tel:${escapeHtml("+" + waDigits)}" style="color:#0f172a;text-decoration:none;font-weight:600;">${escapeHtml(fullPhoneDisplay)}</a> &nbsp;<a href="https://wa.me/${escapeHtml(waDigits)}" style="display:inline-block;padding:2px 8px;background-color:#ecfdf5;border:1px solid #a7f3d0;border-radius:999px;font-size:11px;font-weight:600;color:#047857;text-decoration:none;">Open WhatsApp &rarr;</a>`,
      true
    ),
    buildRow("Company / Organization", `<strong>${escapeHtml(data.companyName)}</strong>`, false),
    buildRow(
      "Number of Cameras",
      `<span style="display:inline-block;padding:3px 10px;background-color:#e0f2fe;color:#0369a1;border-radius:999px;font-size:12px;font-weight:700;">${escapeHtml(data.cameraCount)}</span>`,
      true
    ),
    buildRow("Primary Use Case", escapeHtml(data.useCase), false),
    buildRow(
      "Submitted At",
      `${escapeHtml(istTime)}<br/><span style="font-size:12px;color:#64748b;">UTC: ${escapeHtml(utcTime)}</span>`,
      true
    ),
  ].join("");

  const utmRows = [
    buildRow("utm_source", escapeHtml(data.utmSource || "— (Direct / Organic)"), false),
    buildRow("utm_medium", escapeHtml(data.utmMedium || "—"), true),
    buildRow("utm_campaign", escapeHtml(data.utmCampaign || "—"), false),
    ...(data.utmTerm ? [buildRow("utm_term", escapeHtml(data.utmTerm), true)] : []),
    ...(data.utmContent ? [buildRow("utm_content", escapeHtml(data.utmContent), false)] : []),
    ...(data.gclid ? [buildRow("gclid (Google Ads)", escapeHtml(data.gclid), true)] : []),
    ...(data.fbclid ? [buildRow("fbclid (Meta Ads)", escapeHtml(data.fbclid), false)] : []),
    ...(data.referrer ? [buildRow("Referrer", escapeHtml(data.referrer), true)] : []),
    ...(data.landingUrl ? [buildRow("Landing URL", escapeHtml(data.landingUrl), false)] : []),
  ].join("");

  const html = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:24px 12px;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #cbd5e1;box-shadow:0 4px 20px rgba(15,23,42,0.06);">
      <tr>
        <td style="background:linear-gradient(135deg,#0b192c 0%,#0369a1 65%,#059669 100%);padding:24px 28px;color:#ffffff;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#a7f3d0;margin-bottom:6px;">
            CleanSphere AI CCTV &bull; Lead Capture
          </div>
          <h1 style="margin:0;font-size:21px;line-height:1.3;font-weight:800;color:#ffffff;">
            New Compatibility Audit Request
          </h1>
          <p style="margin:6px 0 0 0;font-size:14px;color:#e0f2fe;">
            ${escapeHtml(data.companyName)} &mdash; ${escapeHtml(data.cameraCount)}
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px 8px 28px;">
          <p style="margin:0 0 14px 0;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748b;">
            Lead &amp; Camera Setup Details
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0;border-radius:10px;border-collapse:collapse;overflow:hidden;">
            ${leadRows}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 28px 24px 28px;">
          <p style="margin:0 0 14px 0;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748b;">
            Campaign Attribution (UTM Parameters)
          </p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0;border-radius:10px;border-collapse:collapse;overflow:hidden;">
            ${utmRows}
          </table>
          <div style="margin-top:20px;padding:14px 16px;background-color:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;font-size:13px;color:#0c4a6e;">
            <strong>SLA Reminder:</strong> The prospect expects a tailored AI readiness assessment within <strong>4 business hours</strong>. Reply directly to this email to reach ${escapeHtml(data.fullName)}.
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
          Sent automatically by CleanSphere Innovations AI CCTV Landing Page &bull; cleansphereinnovation.in
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  const text = [
    `NEW AI CCTV LEAD (#${ref})`,
    `========================================`,
    `Full Name: ${data.fullName}`,
    `Work Email: ${data.workEmail}`,
    `Phone / WhatsApp: ${fullPhoneDisplay} (https://wa.me/${waDigits})`,
    `Company / Organization: ${data.companyName}`,
    `Number of Cameras: ${data.cameraCount}`,
    `Primary Use Case: ${data.useCase}`,
    `Submitted At (IST): ${istTime}`,
    `Submitted At (UTC): ${utcTime}`,
    ``,
    `CAMPAIGN ATTRIBUTION (UTM)`,
    `----------------------------------------`,
    `utm_source: ${data.utmSource || "(Direct / Organic)"}`,
    `utm_medium: ${data.utmMedium || "-"}`,
    `utm_campaign: ${data.utmCampaign || "-"}`,
    ...(data.utmTerm ? [`utm_term: ${data.utmTerm}`] : []),
    ...(data.utmContent ? [`utm_content: ${data.utmContent}`] : []),
    ...(data.gclid ? [`gclid: ${data.gclid}`] : []),
    ...(data.fbclid ? [`fbclid: ${data.fbclid}`] : []),
    ...(data.referrer ? [`Referrer: ${data.referrer}`] : []),
    ...(data.landingUrl ? [`Landing URL: ${data.landingUrl}`] : []),
  ].join("\n");

  return { subject, html, text };
}
