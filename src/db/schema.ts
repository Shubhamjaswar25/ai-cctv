import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const leads = pgTable(
  "leads",
  {
    id: serial("id").primaryKey(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    workEmail: varchar("work_email", { length: 255 }).notNull(),
    countryCode: varchar("country_code", { length: 12 }).notNull().default("+91"),
    phone: varchar("phone", { length: 32 }).notNull(),
    companyName: varchar("company_name", { length: 160 }).notNull(),
    cameraCount: varchar("camera_count", { length: 40 }).notNull(),
    useCase: varchar("use_case", { length: 120 }).notNull(),
    utmSource: varchar("utm_source", { length: 120 }),
    utmMedium: varchar("utm_medium", { length: 120 }),
    utmCampaign: varchar("utm_campaign", { length: 160 }),
    utmTerm: varchar("utm_term", { length: 160 }),
    utmContent: varchar("utm_content", { length: 160 }),
    gclid: varchar("gclid", { length: 180 }),
    fbclid: varchar("fbclid", { length: 180 }),
    landingUrl: text("landing_url"),
    referrer: text("referrer"),
    ipHash: varchar("ip_hash", { length: 64 }),
    userAgent: text("user_agent"),
    emailStatus: varchar("email_status", { length: 24 }).notNull().default("pending"),
    resendMessageId: varchar("resend_message_id", { length: 120 }),
    emailError: text("email_error"),
    status: varchar("status", { length: 32 }).notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("leads_created_at_idx").on(table.createdAt),
    index("leads_ip_hash_created_idx").on(table.ipHash, table.createdAt),
    index("leads_email_idx").on(table.workEmail),
  ]
);

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;
