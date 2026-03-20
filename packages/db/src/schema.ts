import {
  pgTable,
  uuid,
  text,
  boolean,
  timestamp,
  jsonb,
  varchar,
} from "drizzle-orm/pg-core";

export const tenants = pgTable("tenants", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  phoneNumberId: text("phone_number_id").notNull().unique(),
  wabaToken: text("waba_token").notNull(),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const businessConfigs = pgTable("business_configs", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id")
    .references(() => tenants.id)
    .notNull(),
  businessName: text("business_name").notNull(),
  language: varchar("language", { length: 10 }).default("auto").notNull(),
  timezone: text("timezone").default("Africa/Tunis").notNull(),
  hours: text("hours").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  services: jsonb("services").$type<string[]>().default([]).notNull(),
  faq: jsonb("faq")
    .$type<{ question: string; answer: string }[]>()
    .default([])
    .notNull(),
  escalationPhone: text("escalation_phone").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id")
    .references(() => tenants.id)
    .notNull(),
  phone: text("phone").notNull(),
  name: text("name"),
  lastSeen: timestamp("last_seen").defaultNow().notNull(),
  preferences: jsonb("preferences")
    .$type<Record<string, string>>()
    .default({})
    .notNull(),
});

export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id")
    .references(() => tenants.id)
    .notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerName: text("customer_name").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  service: text("service").notNull(),
  status: varchar("status", { length: 20 }).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: uuid("tenant_id")
    .references(() => tenants.id)
    .notNull(),
  customerPhone: text("customer_phone").notNull(),
  direction: varchar("direction", { length: 10 }).notNull(),
  content: text("content").notNull(),
  intent: varchar("intent", { length: 20 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
