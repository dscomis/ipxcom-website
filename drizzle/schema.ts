import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, float } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ── IPXAFRICA LEAD QUALIFICATION SYSTEM ─────────────────────────────────────

/**
 * Africa leads captured by the AI qualification chatbot.
 * Each row represents one prospect conversation.
 */
export const africaLeads = mysqlTable("africa_leads", {
  id: int("id").autoincrement().primaryKey(),

  // Contact info
  name: varchar("name", { length: 256 }),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 64 }),
  organization: varchar("organization", { length: 256 }),
  country: varchar("country", { length: 128 }),
  title: varchar("title", { length: 256 }),

  // Qualification data
  industry: mysqlEnum("industry", [
    "government",
    "defense",
    "oil_gas",
    "telecom",
    "mining",
    "maritime",
    "emergency_services",
    "enterprise",
    "other",
  ]),
  projectType: varchar("projectType", { length: 256 }),
  budget: mysqlEnum("budget", [
    "under_100k",
    "100k_500k",
    "500k_2m",
    "2m_10m",
    "over_10m",
    "unknown",
  ]),
  timeline: mysqlEnum("timeline", [
    "immediate",
    "1_3_months",
    "3_6_months",
    "6_12_months",
    "over_12_months",
    "unknown",
  ]),
  decisionMaker: mysqlEnum("decisionMaker", ["yes", "no", "unknown"]),
  projectDescription: text("projectDescription"),

  // AI scoring
  qualificationScore: float("qualificationScore").default(0), // 0–100
  scoreBreakdown: text("scoreBreakdown"), // JSON string
  aiSummary: text("aiSummary"), // AI-generated lead summary

  // Status
  status: mysqlEnum("status", [
    "new",
    "qualifying",
    "qualified",
    "escalated",
    "contacted",
    "converted",
    "disqualified",
  ]).default("new").notNull(),

  // Chat transcript
  chatTranscript: text("chatTranscript"), // JSON array of messages

  // Escalation
  escalatedAt: timestamp("escalatedAt"),
  escalatedTo: varchar("escalatedTo", { length: 256 }), // agent name/channel
  agentNotes: text("agentNotes"),

  // Metadata
  source: varchar("source", { length: 128 }).default("website"), // website, whatsapp, sms
  utmSource: varchar("utmSource", { length: 128 }),
  utmCampaign: varchar("utmCampaign", { length: 128 }),
  ipAddress: varchar("ipAddress", { length: 64 }),

  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AfricaLead = typeof africaLeads.$inferSelect;
export type InsertAfricaLead = typeof africaLeads.$inferInsert;

/**
 * Chat messages for each lead conversation.
 */
export const africaChatMessages = mysqlTable("africa_chat_messages", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").notNull(),
  role: mysqlEnum("role", ["user", "assistant", "system"]).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AfricaChatMessage = typeof africaChatMessages.$inferSelect;
export type InsertAfricaChatMessage = typeof africaChatMessages.$inferInsert;

/**
 * Agent escalation notifications log.
 */
export const africaEscalations = mysqlTable("africa_escalations", {
  id: int("id").autoincrement().primaryKey(),
  leadId: int("leadId").notNull(),
  channel: mysqlEnum("channel", ["whatsapp", "sms", "teams", "email"]).notNull(),
  recipient: varchar("recipient", { length: 256 }).notNull(),
  message: text("message").notNull(),
  status: mysqlEnum("status", ["sent", "failed", "pending"]).default("pending").notNull(),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AfricaEscalation = typeof africaEscalations.$inferSelect;

// ── SPARTAN BUILDINGS QUOTE LEADS ────────────────────────────────────────────

/**
 * Quote requests submitted via the Spartan Buildings contact form.
 */
export const spartanLeads = mysqlTable("spartan_leads", {
  id: int("id").autoincrement().primaryKey(),

  // Contact info
  firstName: varchar("firstName", { length: 128 }).notNull(),
  lastName: varchar("lastName", { length: 128 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 64 }),
  company: varchar("company", { length: 256 }),

  // Project details
  projectType: mysqlEnum("projectType", [
    "residential_remote",
    "commercial_industrial",
    "utility_scale",
    "quick_power_station",
    "scada_smart_meters",
    "other",
  ]).notNull(),
  capacityKw: varchar("capacityKw", { length: 64 }),
  country: varchar("country", { length: 128 }).notNull(),
  timeline: mysqlEnum("timeline", [
    "immediate",
    "1_3_months",
    "3_6_months",
    "6_12_months",
    "over_12_months",
    "planning",
  ]).default("planning"),
  projectDescription: text("projectDescription"),

  // Status tracking
  status: mysqlEnum("status", [
    "new",
    "contacted",
    "qualified",
    "proposal_sent",
    "closed_won",
    "closed_lost",
  ]).default("new").notNull(),

  // Metadata
  source: varchar("source", { length: 128 }).default("spartan-contact"),
  ipAddress: varchar("ipAddress", { length: 64 }),
  notifiedAt: timestamp("notifiedAt"),

  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SpartanLead = typeof spartanLeads.$inferSelect;
export type InsertSpartanLead = typeof spartanLeads.$inferInsert;

