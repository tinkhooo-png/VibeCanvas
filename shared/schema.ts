import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: text("sess").notNull(), // Changed from jsonb to text for compatibility
    expire: timestamp("expire").notNull(),
  }
);

// User storage table - updated for magic link authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  autoLoginEnabled: varchar("auto_login_enabled").default("false").notNull(),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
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

// Project creation tracking
export const projectCreations = pgTable("project_creations", {
  id: serial("id").primaryKey(),
  projectDescription: text("project_description").notNull(),
  selectionCount: integer("selection_count").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertProjectCreationSchema = createInsertSchema(projectCreations).pick({
  projectDescription: true,
  selectionCount: true,
});

export type InsertProjectCreation = z.infer<typeof insertProjectCreationSchema>;
export type ProjectCreationRecord = typeof projectCreations.$inferSelect;

// Session tracking for usage statistics
export const sessionStats = pgTable("session_stats", {
  id: serial("id").primaryKey(),
  visitedAt: timestamp("visited_at").defaultNow().notNull(),
  userAgent: text("user_agent"),
  completedWizard: text("completed_wizard").default("false").notNull(),
});

export const insertSessionStatsSchema = createInsertSchema(sessionStats).pick({
  userAgent: true,
  completedWizard: true,
});

export type InsertSessionStats = z.infer<typeof insertSessionStatsSchema>;
export type SessionStatsRecord = typeof sessionStats.$inferSelect;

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

// Content management for admin editable content
export const contentItems = pgTable("content_items", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  type: text("type").notNull(), // 'text', 'image', 'html'
  value: text("value").notNull(),
  description: text("description"), // Admin description of what this content is for
  category: text("category"), // Optional grouping (e.g., 'homepage', 'categories', 'general')
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertContentItemSchema = createInsertSchema(contentItems).pick({
  key: true,
  type: true,
  value: true,
  description: true,
  category: true,
});

export const updateContentItemSchema = createInsertSchema(contentItems).pick({
  type: true,
  value: true,
  description: true,
  category: true,
}).partial();

export type InsertContentItem = z.infer<typeof insertContentItemSchema>;
export type UpdateContentItem = z.infer<typeof updateContentItemSchema>;
export type ContentItem = typeof contentItems.$inferSelect;

// Guestbook for service feedback
export const guestbook = pgTable("guestbook", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"), // Optional
  feedback: text("feedback").notNull(),
  rating: integer("rating").notNull(), // 1-5 stars
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertGuestbookSchema = createInsertSchema(guestbook).pick({
  name: true,
  email: true,
  feedback: true,
  rating: true,
}).extend({
  rating: z.number().min(1).max(5), // Validate rating range
});

export type InsertGuestbook = z.infer<typeof insertGuestbookSchema>;
export type GuestbookEntry = typeof guestbook.$inferSelect;

// Magic link tokens for passwordless authentication
export const magicLinkTokens = pgTable("magic_link_tokens", {
  id: serial("id").primaryKey(),
  email: varchar("email").notNull(),
  token: varchar("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  used: timestamp("used"),
  autoLogin: varchar("auto_login").default("false").notNull(), // Store as string for consistency
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertMagicLinkTokenSchema = createInsertSchema(magicLinkTokens).pick({
  email: true,
  token: true,
  expiresAt: true,
  autoLogin: true,
});

export type InsertMagicLinkToken = z.infer<typeof insertMagicLinkTokenSchema>;
export type MagicLinkToken = typeof magicLinkTokens.$inferSelect;
