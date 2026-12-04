import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { spartanLeads } from "../../drizzle/schema";
import { notifyOwner } from "../_core/notification";

const projectTypeLabels: Record<string, string> = {
  residential_remote: "Residential & Remote",
  commercial_industrial: "Commercial & Industrial",
  utility_scale: "Utility-Scale Plant",
  quick_power_station: "Quick Power Station (QPS)",
  scada_smart_meters: "Spartan SCADA & Smart Meters",
  other: "Other",
};

const timelineLabels: Record<string, string> = {
  immediate: "Immediate (< 30 days)",
  "1_3_months": "1–3 Months",
  "3_6_months": "3–6 Months",
  "6_12_months": "6–12 Months",
  over_12_months: "Over 12 Months",
  planning: "Still Planning",
};

export const spartanRouter = router({
  submitLead: publicProcedure
    .input(
      z.object({
        firstName: z.string().min(1).max(128),
        lastName: z.string().min(1).max(128),
        email: z.string().email().max(320),
        phone: z.string().max(64).optional(),
        company: z.string().max(256).optional(),
        projectType: z.enum([
          "residential_remote",
          "commercial_industrial",
          "utility_scale",
          "quick_power_station",
          "scada_smart_meters",
          "other",
        ]),
        capacityKw: z.string().max(64).optional(),
        country: z.string().min(1).max(128),
        timeline: z
          .enum([
            "immediate",
            "1_3_months",
            "3_6_months",
            "6_12_months",
            "over_12_months",
            "planning",
          ])
          .optional(),
        projectDescription: z.string().max(4000).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Get client IP
      const ipAddress =
        (ctx.req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
        ctx.req.socket?.remoteAddress ||
        "unknown";

      // Save lead to database
      const database = await getDb();
      if (!database) throw new Error("Database unavailable");
      const [inserted] = await database
        .insert(spartanLeads)
        .values({
          firstName: input.firstName,
          lastName: input.lastName,
          email: input.email,
          phone: input.phone ?? null,
          company: input.company ?? null,
          projectType: input.projectType,
          capacityKw: input.capacityKw ?? null,
          country: input.country,
          timeline: input.timeline ?? "planning",
          projectDescription: input.projectDescription ?? null,
          status: "new",
          source: "spartan-contact",
          ipAddress,
          notifiedAt: new Date(),
        });

      // Build notification content
      const projectLabel = projectTypeLabels[input.projectType] ?? input.projectType;
      const timelineLabel = input.timeline
        ? timelineLabels[input.timeline] ?? input.timeline
        : "Not specified";

      const notificationContent = `
New Spartan Buildings Quote Request

Contact: ${input.firstName} ${input.lastName}
Email: ${input.email}
Phone: ${input.phone ?? "Not provided"}
Company: ${input.company ?? "Not provided"}
Country: ${input.country}

Project Type: ${projectLabel}
Capacity: ${input.capacityKw ?? "Not specified"}
Timeline: ${timelineLabel}

Project Description:
${input.projectDescription ?? "No description provided"}

---
Submitted via spartan-contact form | IP: ${ipAddress}
      `.trim();

      // Send owner notification
      await notifyOwner({
        title: `🔆 New Spartan Quote: ${input.firstName} ${input.lastName} — ${input.country} (${projectLabel})`,
        content: notificationContent,
      });

      return { success: true, id: inserted?.insertId ?? null };
    }),
});
