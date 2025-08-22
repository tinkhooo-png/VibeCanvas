import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Analytics table to track user selections
export const selectionAnalytics = pgTable("selection_analytics", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  optionId: text("option_id").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  selectedAt: timestamp("selected_at").defaultNow().notNull(),
});

export const insertAnalyticsSchema = createInsertSchema(selectionAnalytics).pick({
  category: true,
  optionId: true,
  title: true,
  description: true,
});

export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
export type SelectionAnalyticsRecord = typeof selectionAnalytics.$inferSelect;

// Design selection schemas
export const designSelectionSchema = z.object({
  category: z.string(),
  value: z.string(),
  title: z.string(),
  description: z.string(),
});

export const designSystemSchema = z.object({
  selections: z.record(z.string(), designSelectionSchema),
  generatedAt: z.string(),
});

export type DesignSelection = z.infer<typeof designSelectionSchema>;
export type DesignSystem = z.infer<typeof designSystemSchema>;
