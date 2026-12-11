"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

interface PrivacyPolicyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({ open, onClose }: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
              <ShieldCheck className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2
                id="privacy-modal-title"
                className="font-display text-lg font-bold text-slate-900"
              >
                Privacy Policy
              </h2>
              <p className="text-[11.5px] text-slate-500">
                CleanSphere Innovations Pvt. Ltd. • Effective 2026
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(85vh-132px)] space-y-4 overflow-y-auto px-6 py-5 text-[14px] leading-relaxed text-slate-600">
          <p>
            <strong className="text-slate-900">
              CleanSphere Innovations Private Limited
            </strong>{" "}
            (&ldquo;CleanSphere&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;)
            respects your privacy and is committed to protecting the business
            contact details and technical information you share when requesting
            an AI CCTV compatibility audit or demo.
          </p>

          <div>
            <h3 className="font-semibold text-slate-900">
              1. Information We Collect
            </h3>
            <p className="mt-1">
              When you submit our audit request form, we collect your full name,
              work email address, phone/WhatsApp number, organization name,
              approximate camera count, primary AI use case, and standard
              campaign attribution parameters (such as UTM source, medium, and
              campaign) from the landing page URL.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              2. How We Use Your Information
            </h3>
            <p className="mt-1">
              We use these details strictly to evaluate your existing CCTV/NVR
              compatibility, prepare your custom quote or pilot proposal,
              communicate via email, phone, or WhatsApp regarding your enquiry,
              and measure the effectiveness of our marketing campaigns. We never
              sell, rent, or trade your contact data to third parties.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              3. Camera Streams &amp; Video Data Security
            </h3>
            <p className="mt-1">
              Submitting this form does not grant us access to any camera feeds.
              During an approved pilot or production deployment, RTSP/ONVIF
              streams are ingested over encrypted channels on a read-only basis.
              All footage remains the exclusive property of the client
              organization and is handled strictly under mutually agreed
              retention and confidentiality terms.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              4. Data Retention &amp; Requests
            </h3>
            <p className="mt-1">
              Lead records are retained only as long as necessary to respond to
              your enquiry and fulfill applicable legal or business obligations.
              To request access, correction, or deletion of your data, contact
              us at{" "}
              <a
                href="mailto:info@cleansphereinnovation.in"
                className="font-semibold text-sky-700 hover:underline"
              >
                info@cleansphereinnovation.in
              </a>
              .
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3.5">
          <Link
            href="/privacy"
            className="text-[12.5px] font-semibold text-sky-700 hover:underline"
          >
            Open standalone page
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-900 px-5 py-2 text-[13px] font-semibold text-white hover:bg-slate-800 transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
