import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { CleanSphereLogo } from "@/components/CleanSphereLogo";

export const metadata: Metadata = {
  title: "Privacy Policy | CleanSphere Innovations Pvt. Ltd.",
  description:
    "How CleanSphere Innovations Pvt. Ltd. handles B2B enquiry information and encrypted RTSP/ONVIF AI CCTV camera streams.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      <header className="sticky top-0 z-30 h-16 border-b border-slate-200 bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="shrink-0">
            <CleanSphereLogo variant="light" size="sm" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-[13px] font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-700 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to AI CCTV Audit
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-11 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Data Privacy &amp; Stream Security
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Privacy Policy
          </h1>
          <p className="mt-2 text-[13.5px] text-slate-500">
            CleanSphere Innovations Private Limited &bull; Effective January 1,
            2026
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-600">
            <p>
              CleanSphere Innovations Private Limited (&ldquo;CleanSphere&rdquo;,
              &ldquo;we&rdquo;, &ldquo;our&rdquo;), headquartered in Greater
              Noida, Uttar Pradesh, India, respects your privacy and safeguards
              the business contact details and technical metadata submitted
              through this AI CCTV compatibility audit page.
            </p>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                1. Information Collected via the Lead Form
              </h2>
              <p className="mt-2">
                When requesting a compatibility audit or demo, you provide your
                full name, work email address, phone/WhatsApp number, company or
                organization name, camera count bracket, and primary use case.
                We also record non-personal campaign attribution parameters
                (such as <code>utm_source</code>, <code>utm_medium</code>, and{" "}
                <code>utm_campaign</code>) and a one-way cryptographic hash of
                your network IP strictly for spam prevention and rate limiting.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                2. Purpose of Processing
              </h2>
              <p className="mt-2">
                Your contact information is used solely to assess CCTV/NVR AI
                readiness, prepare a custom deployment proposal, contact you via
                email, phone, or WhatsApp regarding your enquiry, and evaluate
                paid campaign performance. We do not sell, broker, or rent your
                information to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                3. Camera Feed &amp; Video Confidentiality
              </h2>
              <p className="mt-2">
                Submitting the online audit form never connects or exposes your
                CCTV streams. Any subsequent pilot or production integration
                requires explicit written authorization, connects read-only via
                encrypted protocols (TLS/VPN), keeps full ownership of video
                footage with your organization, and adheres to agreed snapshot
                retention windows.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                4. Third-Party Processors
              </h2>
              <p className="mt-2">
                We rely on vetted infrastructure providers (such as Resend for
                transactional lead email delivery and secure database hosting)
                strictly to process enquiries reliably and securely.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-slate-900">
                5. Access, Correction &amp; Deletion
              </h2>
              <p className="mt-2">
                To request a copy, update, or permanent removal of your enquiry
                record, email{" "}
                <a
                  href="mailto:info@cleansphereinnovation.in"
                  className="font-semibold text-sky-700 hover:underline"
                >
                  info@cleansphereinnovation.in
                </a>{" "}
                or visit{" "}
                <a
                  href="https://cleansphereinnovation.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sky-700 hover:underline"
                >
                  cleansphereinnovation.in
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-[13px] text-slate-500">
        Copyright © 2026 CleanSphere Innovations Pvt. Ltd.
      </footer>
    </div>
  );
}
