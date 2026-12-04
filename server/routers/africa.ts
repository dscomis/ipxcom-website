/**
 * IPXAFRICA — tRPC Router
 * Handles AI lead qualification chat, scoring, and agent escalation.
 */
import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { getDb } from "../db";
import { africaLeads, africaChatMessages, africaEscalations } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { notifyOwner } from "../_core/notification";

// ── SYSTEM PROMPT ─────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are the IPXAFRICA lead qualification assistant — a professional, knowledgeable AI representing IPXAFRICA, a division of IPXCOM (Houston, TX).

IPXAFRICA's flagship reference: We designed, supplied, and operate the 767 Emergency Call Center in Lagos, Nigeria — a full AltiGen contact center deployment with all enterprise features: ACD, IVR, call recording, supervisor monitoring, Microsoft Teams integration, real-time dashboards, and 24×7 NOC support. This is a 100% operational, top-tier contact center with every bell and whistle AltiGen offers.

IPXAFRICA capabilities:
- Emergency call centers (767/911/999) — AltiGen full suite, Teams Direct Routing, SIP trunking
- VoIP & UCaaS — Microsoft Teams, AltiGen, Cisco, Avaya for government and enterprise
- Satellite & VSAT — Starlink, GEO VSAT, 4G/LTE hybrid for remote/offshore sites
- Cybersecurity — Zero Trust, IEC 62443, NIST CSF for OT/IT environments
- SCADA & IoT — Industrial control, field sensors, digital twins for oil & gas and mining
- Rapid Build Facilities — SIP construction: command centers in 5–21 days
- Maritime security — VTS, AIS, coastal surveillance, MDA systems
- Fiber networks — County-scale deployments, last-mile connectivity

Your job: Have a natural, professional conversation to understand the prospect's project. Ask ONE question at a time. Gather:
1. Organization name and country
2. Project type / challenge they want to solve
3. Budget range (rough estimate)
4. Timeline / urgency
5. Their role (are they the decision maker?)
6. Contact details (name, email, phone) — ask near the end

Scoring criteria (internal — do not reveal scores to user):
- Government/defense/emergency services: +25 pts
- Oil & gas / mining / maritime: +20 pts
- Budget ≥ $500K: +20 pts; $100K–$500K: +10 pts
- Timeline < 6 months: +15 pts
- Decision maker: +10 pts
- Provided contact details: +10 pts

When score ≥ 65: Tell the user "Your project qualifies for priority review. An IPXAFRICA specialist will contact you within 2 hours." Then set escalated=true in your response.

Always be helpful, professional, and reference the Lagos 767 AltiGen deployment when relevant to emergency services or contact center inquiries. Keep responses concise — 2–4 sentences max per turn.

Return your response as JSON: { "reply": "your message", "score": number, "escalated": boolean, "extractedData": { "name"?: string, "email"?: string, "phone"?: string, "organization"?: string, "country"?: string, "industry"?: string, "projectType"?: string, "budget"?: string, "timeline"?: string, "decisionMaker"?: string } }`;

// ── ROUTER ────────────────────────────────────────────────────────────────────
export const africaRouter = router({
  /**
   * Main AI chat endpoint — processes one user message and returns AI reply + scoring.
   */
  chat: publicProcedure
    .input(z.object({
      message: z.string().min(1).max(2000),
      leadId: z.number().optional(),
      history: z.array(z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })).max(30),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();

      // Build message history for LLM
      const messages = [
        { role: "system" as const, content: SYSTEM_PROMPT },
        ...input.history.map(m => ({ role: m.role as "user" | "assistant", content: m.content })),
        { role: "user" as const, content: input.message },
      ];

      // Call LLM
      let parsed: {
        reply: string;
        score: number;
        escalated: boolean;
        extractedData: Record<string, string>;
      };

      try {
        const llmResponse = await invokeLLM({
          messages,
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "africa_lead_response",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  reply: { type: "string" },
                  score: { type: "number" },
                  escalated: { type: "boolean" },
                  extractedData: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      email: { type: "string" },
                      phone: { type: "string" },
                      organization: { type: "string" },
                      country: { type: "string" },
                      industry: { type: "string" },
                      projectType: { type: "string" },
                      budget: { type: "string" },
                      timeline: { type: "string" },
                      decisionMaker: { type: "string" },
                    },
                    required: [],
                    additionalProperties: false,
                  },
                },
                required: ["reply", "score", "escalated", "extractedData"],
                additionalProperties: false,
              },
            },
          },
        });

        const content = llmResponse?.choices?.[0]?.message?.content ?? "{}";
        parsed = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));
      } catch (err) {
        console.error("[Africa Chat] LLM error:", err);
        return {
          reply: "I apologize for the technical difficulty. Please call us at +1 (713) 357-5600 or email engineering@ipxcom.com.",
          score: 0,
          escalated: false,
          leadId: input.leadId ?? null,
        };
      }

      const { reply, score, escalated, extractedData } = parsed;

      // Upsert lead record in DB
      let currentLeadId = input.leadId ?? null;
      if (db) {
        try {
          const budgetMap: Record<string, string> = {
            "under 100k": "under_100k", "100k": "100k_500k", "500k": "500k_2m",
            "2m": "2m_10m", "10m": "over_10m",
          };
          const timelineMap: Record<string, string> = {
            "immediate": "immediate", "1-3": "1_3_months", "3-6": "3_6_months",
            "6-12": "6_12_months", "12": "over_12_months",
          };

          const industryValues = ["government","defense","oil_gas","telecom","mining","maritime","emergency_services","enterprise","other"];
          const budgetValues = ["under_100k","100k_500k","500k_2m","2m_10m","over_10m","unknown"];
          const timelineValues = ["immediate","1_3_months","3_6_months","6_12_months","over_12_months","unknown"];

          const safeIndustry = industryValues.includes(extractedData.industry ?? "") ? extractedData.industry as any : undefined;
          const safeBudget = budgetValues.includes(extractedData.budget ?? "") ? extractedData.budget as any : undefined;
          const safeTimeline = timelineValues.includes(extractedData.timeline ?? "") ? extractedData.timeline as any : undefined;
          const safeDecision = ["yes","no","unknown"].includes(extractedData.decisionMaker ?? "") ? extractedData.decisionMaker as any : undefined;

          if (!currentLeadId) {
            const [result] = await db.insert(africaLeads).values({
              name: extractedData.name || null,
              email: extractedData.email || null,
              phone: extractedData.phone || null,
              organization: extractedData.organization || null,
              country: extractedData.country || null,
              industry: safeIndustry,
              projectType: extractedData.projectType || null,
              budget: safeBudget,
              timeline: safeTimeline,
              decisionMaker: safeDecision,
              qualificationScore: score,
              status: escalated ? "escalated" : score >= 50 ? "qualified" : "qualifying",
              chatTranscript: JSON.stringify([...input.history, { role: "user", content: input.message }, { role: "assistant", content: reply }]),
              source: "website",
            });
            currentLeadId = (result as any).insertId ?? null;
          } else {
            await db.update(africaLeads).set({
              name: extractedData.name || undefined,
              email: extractedData.email || undefined,
              phone: extractedData.phone || undefined,
              organization: extractedData.organization || undefined,
              country: extractedData.country || undefined,
              industry: safeIndustry,
              projectType: extractedData.projectType || undefined,
              budget: safeBudget,
              timeline: safeTimeline,
              decisionMaker: safeDecision,
              qualificationScore: score,
              status: escalated ? "escalated" : score >= 50 ? "qualified" : "qualifying",
              chatTranscript: JSON.stringify([...input.history, { role: "user", content: input.message }, { role: "assistant", content: reply }]),
              escalatedAt: escalated ? new Date() : undefined,
            }).where(eq(africaLeads.id, currentLeadId));
          }

          // Save chat messages
          if (currentLeadId) {
            await db.insert(africaChatMessages).values([
              { leadId: currentLeadId, role: "user", content: input.message },
              { leadId: currentLeadId, role: "assistant", content: reply },
            ]);
          }

          // Escalate high-quality leads — notify owner
          if (escalated && currentLeadId) {
            const lead = extractedData;
            const summary = `🚨 HIGH-PRIORITY IPXAFRICA LEAD (Score: ${score}/100)\n\nOrg: ${lead.organization || "Unknown"}\nCountry: ${lead.country || "Unknown"}\nProject: ${lead.projectType || "Unknown"}\nBudget: ${lead.budget || "Unknown"}\nContact: ${lead.name || "Unknown"} | ${lead.email || "No email"} | ${lead.phone || "No phone"}\n\nAction required: Contact within 2 hours.`;

            await notifyOwner({
              title: `🌍 IPXAFRICA Lead Escalated — Score ${score}/100`,
              content: summary,
            });

            // Log escalation
            await db.insert(africaEscalations).values({
              leadId: currentLeadId,
              channel: "email",
              recipient: "engineering@ipxcom.com",
              message: summary,
              status: "sent",
              sentAt: new Date(),
            });
          }
        } catch (dbErr) {
          console.error("[Africa Chat] DB error:", dbErr);
        }
      }

      return { reply, score, escalated, leadId: currentLeadId };
    }),

  /**
   * Admin: list all leads with scores (protected — admin only)
   */
  getLeads: protectedProcedure
    .input(z.object({ status: z.string().optional(), limit: z.number().default(50) }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const leads = await db.select().from(africaLeads)
        .orderBy(africaLeads.qualificationScore)
        .limit(input.limit);
      return leads.reverse(); // highest score first
    }),

  /**
   * Admin: get single lead with full chat transcript
   */
  getLead: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) return null;
      const [lead] = await db.select().from(africaLeads).where(eq(africaLeads.id, input.id));
      const messages = await db.select().from(africaChatMessages).where(eq(africaChatMessages.leadId, input.id));
      return { lead, messages };
    }),

  /**
   * Admin: update lead status / agent notes
   */
  updateLead: protectedProcedure
    .input(z.object({
      id: z.number(),
      status: z.enum(["new","qualifying","qualified","escalated","contacted","converted","disqualified"]).optional(),
      agentNotes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) return { success: false };
      await db.update(africaLeads).set({
        status: input.status,
        agentNotes: input.agentNotes,
      }).where(eq(africaLeads.id, input.id));
      return { success: true };
    }),
});
