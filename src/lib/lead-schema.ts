import { z } from "zod";

export const CAMERA_COUNT_OPTIONS = [
  "1–10 Cameras",
  "11–50 Cameras",
  "51–200 Cameras",
  "200+ Cameras",
] as const;

export const USE_CASE_OPTIONS = [
  "Anti-Littering & Cleanliness (TOMS)",
  "Perimeter & Intrusion Security",
  "Workplace Safety & Compliance",
  "Custom AI Vision Solution",
] as const;

export const COUNTRY_CODES = [
  { code: "+91", label: "IN +91", country: "India" },
  { code: "+971", label: "AE +971", country: "United Arab Emirates" },
  { code: "+65", label: "SG +65", country: "Singapore" },
  { code: "+1", label: "US +1", country: "United States / Canada" },
  { code: "+44", label: "UK +44", country: "United Kingdom" },
  { code: "+966", label: "SA +966", country: "Saudi Arabia" },
  { code: "+974", label: "QA +974", country: "Qatar" },
  { code: "+61", label: "AU +61", country: "Australia" },
  { code: "+60", label: "MY +60", country: "Malaysia" },
  { code: "+49", label: "DE +49", country: "Germany" },
] as const;

export type CameraCountOption = (typeof CAMERA_COUNT_OPTIONS)[number];
export type UseCaseOption = (typeof USE_CASE_OPTIONS)[number];

const optionalTrackingString = (maxLength: number) =>
  z
    .string()
    .trim()
    .max(maxLength)
    .optional()
    .or(z.literal(""))
    .transform((val) => (val && val.length > 0 ? val : undefined));

export const leadSubmissionSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be under 120 characters."),
  workEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid work email address.")
    .max(255, "Email address is too long."),
  countryCode: z
    .string()
    .trim()
    .regex(/^\+\d{1,4}$/, "Please choose a valid country code.")
    .default("+91"),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(24, "Phone number is too long.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 6 && digits.length <= 15;
    }, "Please enter a phone number with 6 to 15 digits.")
    .refine(
      (value) => /^[\d\s\-().+]+$/.test(value),
      "Phone number contains invalid characters."
    ),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(160, "Company name must be under 160 characters."),
  cameraCount: z.enum(CAMERA_COUNT_OPTIONS, {
    error: "Please select your approximate number of cameras.",
  }),
  useCase: z.enum(USE_CASE_OPTIONS, {
    error: "Please select your primary AI monitoring use case.",
  }),
  // UTM & ad click tracking parameters captured from the URL
  utm_source: optionalTrackingString(120),
  utm_medium: optionalTrackingString(120),
  utm_campaign: optionalTrackingString(160),
  utm_term: optionalTrackingString(160),
  utm_content: optionalTrackingString(160),
  gclid: optionalTrackingString(180),
  fbclid: optionalTrackingString(180),
  landing_url: optionalTrackingString(1000),
  referrer: optionalTrackingString(1000),
  // Spam / bot detection fields
  website: z.string().max(250).optional().default(""),
  formStartedAt: z.number().finite().optional(),
});

export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;

export function formatLeadReference(id: number): string {
  return `CS-${String(id).padStart(4, "0")}`;
}

export function normalizeWhatsAppDigits(countryCode: string, phone: string): string {
  const ccDigits = countryCode.replace(/\D/g, "");
  let phoneDigits = phone.replace(/\D/g, "");
  // Strip redundant leading zero or country code if user pasted it in phone box
  if (phoneDigits.startsWith("0") && phoneDigits.length > 10) {
    phoneDigits = phoneDigits.replace(/^0+/, "");
  }
  if (ccDigits && phoneDigits.startsWith(ccDigits) && phoneDigits.length > ccDigits.length + 7) {
    return phoneDigits;
  }
  return `${ccDigits}${phoneDigits}`;
}
