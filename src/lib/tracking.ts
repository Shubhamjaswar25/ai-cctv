"use client";

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  landing_url?: string;
  referrer?: string;
}

export interface LeadConversionPayload {
  leadRef: string;
  cameraCount: string;
  useCase: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = "cleansphere_ai_cctv_utm_v1";
const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

export function captureUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};

  let stored: UtmParams = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as UtmParams;
    }
  } catch {
    stored = {};
  }

  const searchParams = new URLSearchParams(window.location.search);
  const fromUrl: UtmParams = {};
  let hasNewUrlParam = false;

  for (const key of TRACKING_KEYS) {
    const val = searchParams.get(key)?.trim();
    if (val) {
      fromUrl[key] = val;
      hasNewUrlParam = true;
    }
  }

  const merged: UtmParams = {
    ...stored,
    ...fromUrl,
    landing_url: hasNewUrlParam
      ? window.location.href
      : stored.landing_url || window.location.href,
    referrer: stored.referrer || document.referrer || undefined,
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore restricted sessionStorage contexts (e.g. strict privacy browsers)
  }

  return merged;
}

export function trackLeadConversion(payload: LeadConversionPayload): void {
  if (typeof window === "undefined") return;

  const eventData = {
    event: "generate_lead",
    lead_reference: payload.leadRef,
    camera_count: payload.cameraCount,
    use_case: payload.useCase,
    utm_source: payload.utmSource || "direct",
    utm_medium: payload.utmMedium || "none",
    utm_campaign: payload.utmCampaign || "none",
    currency: "INR",
    value:
      payload.cameraCount === "200+ Cameras"
        ? 50000
        : payload.cameraCount === "51–200 Cameras"
          ? 20000
          : payload.cameraCount === "11–50 Cameras"
            ? 8000
            : 2500,
  };

  // Google Tag Manager dataLayer push
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventData);

  // Google Analytics 4 / Google Ads gtag event
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      event_category: "ai_cctv_lead_gen",
      event_label: `${payload.cameraCount} | ${payload.useCase}`,
      camera_count: payload.cameraCount,
      use_case: payload.useCase,
      transaction_id: payload.leadRef,
    });

    const adsSendTo = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
    if (adsSendTo) {
      window.gtag("event", "conversion", {
        send_to: adsSendTo,
        transaction_id: payload.leadRef,
      });
    }
  }

  // Meta Pixel Lead event
  if (typeof window.fbq === "function") {
    window.fbq("track", "Lead", {
      content_name: payload.useCase,
      content_category: payload.cameraCount,
    });
  }

  // Typed browser event for analytics wrappers or verification hooks
  window.dispatchEvent(
    new CustomEvent("cleansphere:lead_submitted", { detail: eventData })
  );
}
