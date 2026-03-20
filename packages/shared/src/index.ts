import { z } from "zod";

// --- Tenant ---
export const TenantSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  phoneNumberId: z.string(),
  wabaToken: z.string(),
  active: z.boolean().default(true),
  createdAt: z.date(),
});
export type Tenant = z.infer<typeof TenantSchema>;

// --- Business config ---
export const BusinessConfigSchema = z.object({
  tenantId: z.string().uuid(),
  businessName: z.string(),
  language: z.enum(["fr", "ar", "darija", "auto"]).default("auto"),
  timezone: z.string().default("Africa/Tunis"),
  hours: z.string(), // "Lun-Sam 9h-20h"
  address: z.string(),
  phone: z.string(),
  services: z.array(z.string()),
  faq: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    }),
  ),
  escalationPhone: z.string(),
});
export type BusinessConfig = z.infer<typeof BusinessConfigSchema>;

// --- Message ---
export const IntentSchema = z.enum([
  "FAQ",
  "BOOKING",
  "ORDER",
  "COMPLAINT",
  "ESCALATE",
  "UNKNOWN",
]);
export type Intent = z.infer<typeof IntentSchema>;

export interface Message {
  id: string;
  tenantId: string;
  customerPhone: string;
  direction: "inbound" | "outbound";
  content: string;
  intent?: Intent;
  createdAt: Date;
}

// --- Session ---
export interface ConversationSession {
  tenantId: string;
  customerPhone: string;
  messages: Array<{ role: "user" | "assistant"; content: string }>;
  lastActivity: number;
}

// --- Booking ---
export interface Booking {
  id: string;
  tenantId: string;
  customerPhone: string;
  customerName: string;
  date: string;
  time: string;
  service: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: Date;
}

// --- Webhook payload from Meta ---
export const MetaWebhookSchema = z.object({
  object: z.string(),
  entry: z.array(
    z.object({
      id: z.string(),
      changes: z.array(
        z.object({
          value: z.object({
            metadata: z.object({
              phone_number_id: z.string(),
            }),
            messages: z
              .array(
                z.object({
                  id: z.string(),
                  from: z.string(),
                  type: z.string(),
                  text: z.object({ body: z.string() }).optional(),
                  timestamp: z.string(),
                }),
              )
              .optional(),
          }),
          field: z.string(),
        }),
      ),
    }),
  ),
});
export type MetaWebhook = z.infer<typeof MetaWebhookSchema>;
