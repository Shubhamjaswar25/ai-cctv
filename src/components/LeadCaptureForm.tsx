"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  CAMERA_COUNT_OPTIONS,
  COUNTRY_CODES,
  USE_CASE_OPTIONS,
  type UseCaseOption,
} from "@/lib/lead-schema";
import {
  captureUtmParams,
  trackLeadConversion,
  type UtmParams,
} from "@/lib/tracking";

interface FormValues {
  fullName: string;
  workEmail: string;
  countryCode: string;
  phone: string;
  companyName: string;
  cameraCount: string;
  useCase: string;
  website: string; // Hidden honeypot field
}

interface SubmittedReceipt {
  leadRef: string;
  message: string;
  companyName: string;
  cameraCount: string;
  useCase: string;
  workEmail: string;
}

interface LeadCaptureFormProps {
  selectedUseCase: string;
  onSelectedUseCaseChange: (next: string) => void;
  focusSignal: number;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  workEmail: "",
  countryCode: "+91",
  phone: "",
  companyName: "",
  cameraCount: "",
  useCase: "",
  website: "",
};

function validateClient(values: FormValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  const email = values.workEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.workEmail = "Please enter a valid work email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 6 || digits.length > 15 || !/^[\d\s\-().+]+$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone or WhatsApp number (6–15 digits).";
  }
  if (values.companyName.trim().length < 2) {
    errors.companyName = "Please enter your company or organization name.";
  }
  if (!CAMERA_COUNT_OPTIONS.includes(values.cameraCount as (typeof CAMERA_COUNT_OPTIONS)[number])) {
    errors.cameraCount = "Please select your camera count range.";
  }
  if (!USE_CASE_OPTIONS.includes(values.useCase as UseCaseOption)) {
    errors.useCase = "Please select your primary use case.";
  }
  return errors;
}

export function LeadCaptureForm({
  selectedUseCase,
  onSelectedUseCaseChange,
  focusSignal,
}: LeadCaptureFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  const utmRef = useRef<UtmParams>({});
  const formStartedAtRef = useRef<number | null>(null);
  const fullNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    utmRef.current = captureUtmParams();
    formStartedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (focusSignal > 0) {
      const timer = window.setTimeout(() => {
        fullNameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [focusSignal]);

  const effectiveValues: FormValues = {
    ...values,
    useCase: selectedUseCase,
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    if (field === "useCase") {
      onSelectedUseCaseChange(nextValue);
    } else {
      setValues((prev) => ({ ...prev, [field]: nextValue }));
    }
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (formError) setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const clientErrors = validateClient(effectiveValues);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormError("Please complete all required fields highlighted below.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    try {
      const utm = utmRef.current;
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          workEmail: values.workEmail.trim(),
          countryCode: values.countryCode,
          phone: values.phone.trim(),
          companyName: effectiveValues.companyName.trim(),
          cameraCount: effectiveValues.cameraCount,
          useCase: effectiveValues.useCase,
          website: effectiveValues.website,
          formStartedAt: formStartedAtRef.current ?? undefined,
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign,
          utm_term: utm.utm_term,
          utm_content: utm.utm_content,
          gclid: utm.gclid,
          fbclid: utm.fbclid,
          landing_url: utm.landing_url,
          referrer: utm.referrer,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        leadRef?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setFormError(
          payload.error ||
            "We couldn't submit your request right now. Please try again or email info@cleansphereinnovation.in."
        );
        return;
      }

      const leadRef = payload.leadRef || "CS-NEW";
      const confirmationMessage =
        payload.message ||
        "Thank you! Your CCTV audit request has been received. Our team will reach out shortly.";

      setReceipt({
        leadRef,
        message: confirmationMessage,
        companyName: effectiveValues.companyName.trim(),
        cameraCount: effectiveValues.cameraCount,
        useCase: effectiveValues.useCase,
        workEmail: effectiveValues.workEmail.trim(),
      });

      // Fire Google Ads / GA4 / GTM / Meta Pixel conversion events
      trackLeadConversion({
        leadRef,
        cameraCount: effectiveValues.cameraCount,
        useCase: effectiveValues.useCase,
        utmSource: utm.utm_source,
        utmMedium: utm.utm_medium,
        utmCampaign: utm.utm_campaign,
      });
    } catch {
      setFormError(
        "Network error while sending your request. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues({
      ...INITIAL_VALUES,
      countryCode: values.countryCode,
    });
    onSelectedUseCaseChange("");
    setFieldErrors({});
    setFormError(null);
    setReceipt(null);
    formStartedAtRef.current = Date.now();
  };

  const inputBase =
    "w-full rounded-xl border bg-white px-3.5 py-2.5 text-[14.5px] text-slate-900 placeholder:text-slate-400 shadow-xs transition focus:outline-none focus:ring-2";
  const inputNormal =
    "border-slate-300 hover:border-slate-400 focus:border-sky-600 focus:ring-sky-600/15";
  const inputError =
    "border-rose-400 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/15";

  if (receipt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-emerald-200 bg-white p-7 sm:p-10 shadow-xl shadow-slate-900/[0.06]"
      >
        <div className="flex flex-col items-start">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white shadow-lg shadow-emerald-600/25">
            <CheckCircle2 className="h-7 w-7" />
          </div>

          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-emerald-700">
            REQUEST REF #{receipt.leadRef}
          </span>

          <h3 className="mt-3 font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-slate-900">
            Audit Request Received
          </h3>

          <p className="mt-2.5 text-[15.5px] leading-relaxed text-slate-700">
            {receipt.message}
          </p>

          <div className="mt-6 grid w-full grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Organization
              </p>
              <p className="mt-0.5 text-[14px] font-bold text-slate-900 break-words">
                {receipt.companyName}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Camera Scope
              </p>
              <p className="mt-0.5 text-[14px] font-bold text-sky-700">
                {receipt.cameraCount}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Primary Use Case
              </p>
              <p className="mt-0.5 text-[14px] font-semibold text-slate-800">
                {receipt.useCase}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[13px] font-medium text-emerald-800">
            <Clock className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              Expected response within <strong>4 business hours</strong> at{" "}
              <span className="underline decoration-emerald-300 underline-offset-2">
                {receipt.workEmail}
              </span>{" "}
              and WhatsApp.
            </span>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-700 transition cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Submit another facility request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9 lg:p-10 shadow-xl shadow-slate-900/[0.06]">
      <div>
        <h2 className="font-display text-2xl sm:text-[30px] font-extrabold leading-tight tracking-tight text-slate-900">
          Get a Free AI Readiness Audit &amp; Custom Quote
        </h2>
        <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-slate-600">
          Enter your details below. Our AI engineering team will evaluate your
          current CCTV setup and send a tailored deployment plan within 4
          business hours.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
        {/* Hidden Honeypot Trap — Invisible to real visitors */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="lead-website">Website</label>
          <input
            id="lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => handleFieldChange("website", e.target.value)}
          />
        </div>

        {/* Full Name & Work Email */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-fullName"
              className="mb-1.5 block text-[13px] font-semibold text-slate-800"
            >
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              ref={fullNameInputRef}
              id="lead-fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="e.g., Rahul Sharma"
              value={values.fullName}
              onChange={(e) => handleFieldChange("fullName", e.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? "err-fullName" : undefined}
              className={`${inputBase} ${fieldErrors.fullName ? inputError : inputNormal}`}
            />
            {fieldErrors.fullName && (
              <p id="err-fullName" className="mt-1 text-[12px] font-medium text-rose-600">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="lead-workEmail"
              className="mb-1.5 block text-[13px] font-semibold text-slate-800"
            >
              Work Email <span className="text-rose-500">*</span>
            </label>
            <input
              id="lead-workEmail"
              name="workEmail"
              type="email"
              required
              autoComplete="email"
              placeholder="rahul@company.com"
              value={values.workEmail}
              onChange={(e) => handleFieldChange("workEmail", e.target.value)}
              aria-invalid={Boolean(fieldErrors.workEmail)}
              aria-describedby={fieldErrors.workEmail ? "err-workEmail" : undefined}
              className={`${inputBase} ${fieldErrors.workEmail ? inputError : inputNormal}`}
            />
            {fieldErrors.workEmail && (
              <p id="err-workEmail" className="mt-1 text-[12px] font-medium text-rose-600">
                {fieldErrors.workEmail}
              </p>
            )}
          </div>
        </div>

        {/* Phone / WhatsApp & Company */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-phone"
              className="mb-1.5 block text-[13px] font-semibold text-slate-800"
            >
              Phone / WhatsApp Number <span className="text-rose-500">*</span>
            </label>
            <div className="flex gap-2">
              <select
                id="lead-countryCode"
                name="countryCode"
                aria-label="Country dialing code"
                value={values.countryCode}
                onChange={(e) => handleFieldChange("countryCode", e.target.value)}
                className="w-[100px] shrink-0 rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2.5 text-[13.5px] font-semibold text-slate-800 shadow-xs transition hover:border-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/15"
              >
                {COUNTRY_CODES.map((cc) => (
                  <option key={cc.code} value={cc.code}>
                    {cc.label}
                  </option>
                ))}
              </select>
              <input
                id="lead-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel-national"
                placeholder="98765 43210"
                value={values.phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "err-phone" : undefined}
                className={`${inputBase} min-w-0 flex-1 ${
                  fieldErrors.phone ? inputError : inputNormal
                }`}
              />
            </div>
            {fieldErrors.phone && (
              <p id="err-phone" className="mt-1 text-[12px] font-medium text-rose-600">
                {fieldErrors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="lead-companyName"
              className="mb-1.5 block text-[13px] font-semibold text-slate-800"
            >
              Company / Organization Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="lead-companyName"
              name="companyName"
              type="text"
              required
              autoComplete="organization"
              placeholder="e.g., Horizon Tech Park Pvt. Ltd."
              value={values.companyName}
              onChange={(e) => handleFieldChange("companyName", e.target.value)}
              aria-invalid={Boolean(fieldErrors.companyName)}
              aria-describedby={
                fieldErrors.companyName ? "err-companyName" : undefined
              }
              className={`${inputBase} ${
                fieldErrors.companyName ? inputError : inputNormal
              }`}
            />
            {fieldErrors.companyName && (
              <p
                id="err-companyName"
                className="mt-1 text-[12px] font-medium text-rose-600"
              >
                {fieldErrors.companyName}
              </p>
            )}
          </div>
        </div>

        {/* Number of Cameras & Primary Use Case */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lead-cameraCount"
              className="mb-1.5 block text-[13px] font-semibold text-slate-800"
            >
              Number of Cameras <span className="text-rose-500">*</span>
            </label>
            <select
              id="lead-cameraCount"
              name="cameraCount"
              required
              value={values.cameraCount}
              onChange={(e) => handleFieldChange("cameraCount", e.target.value)}
              aria-invalid={Boolean(fieldErrors.cameraCount)}
              aria-describedby={
                fieldErrors.cameraCount ? "err-cameraCount" : undefined
              }
              className={`${inputBase} ${
                values.cameraCount === "" ? "text-slate-400" : "text-slate-900"
              } ${fieldErrors.cameraCount ? inputError : inputNormal}`}
            >
              <option value="" disabled>
                Select camera count
              </option>
              {CAMERA_COUNT_OPTIONS.map((option) => (
                <option key={option} value={option} className="text-slate-900">
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.cameraCount && (
              <p
                id="err-cameraCount"
                className="mt-1 text-[12px] font-medium text-rose-600"
              >
                {fieldErrors.cameraCount}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="lead-useCase"
              className="mb-1.5 block text-[13px] font-semibold text-slate-800"
            >
              Primary Use Case <span className="text-rose-500">*</span>
            </label>
            <select
              id="lead-useCase"
              name="useCase"
              required
              value={effectiveValues.useCase}
              onChange={(e) => handleFieldChange("useCase", e.target.value)}
              aria-invalid={Boolean(fieldErrors.useCase)}
              aria-describedby={fieldErrors.useCase ? "err-useCase" : undefined}
              className={`${inputBase} ${
                effectiveValues.useCase === "" ? "text-slate-400" : "text-slate-900"
              } ${fieldErrors.useCase ? inputError : inputNormal}`}
            >
              <option value="" disabled>
                Select primary use case
              </option>
              {USE_CASE_OPTIONS.map((option) => (
                <option key={option} value={option} className="text-slate-900">
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.useCase && (
              <p id="err-useCase" className="mt-1 text-[12px] font-medium text-rose-600">
                {fieldErrors.useCase}
              </p>
            )}
          </div>
        </div>

        {/* Form-level Error Banner */}
        {formError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-[13px] font-medium text-rose-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{formError}</span>
          </div>
        )}

        {/* Submit CTA Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-emerald-600 px-6 py-3.5 text-[15px] font-bold text-white shadow-xl shadow-sky-600/25 transition hover:from-sky-700 hover:to-emerald-700 hover:shadow-sky-600/35 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
                <span>Submitting Audit Request...</span>
              </>
            ) : (
              <>
                <span>Request Free Demo &amp; Compatibility Check</span>
                <ArrowRight className="h-4.5 w-4.5 shrink-0" />
              </>
            )}
          </button>

          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[12px] text-slate-500">
            <span className="inline-flex items-center gap-1 font-medium text-slate-600">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              No new hardware needed
            </span>
            <span aria-hidden="true">•</span>
            <span>No credit card required</span>
            <span aria-hidden="true">•</span>
            <span>We reply within 4 business hours</span>
          </p>
        </div>
      </form>
    </div>
  );
}
