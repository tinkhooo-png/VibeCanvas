import { type User, type InsertUser, type SelectionAnalyticsRecord, type InsertAnalytics } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  // Analytics methods
  recordSelection(analytics: InsertAnalytics): Promise<SelectionAnalyticsRecord>;
  getSelectionStats(): Promise<Array<{ category: string; optionId: string; title: string; count: number }>>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private analytics: Array<SelectionAnalyticsRecord>;

  constructor() {
    this.users = new Map();
    this.analytics = [];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async recordSelection(analytics: InsertAnalytics): Promise<SelectionAnalyticsRecord> {
    const record: SelectionAnalyticsRecord = {
      id: this.analytics.length + 1,
      ...analytics,
      selectedAt: new Date(),
    };
    this.analytics.push(record);
    return record;
  }

  async getSelectionStats(): Promise<Array<{ category: string; optionId: string; title: string; count: number }>> {
    const statsMap = new Map<string, { category: string; optionId: string; title: string; count: number }>();
    
    for (const record of this.analytics) {
      const key = `${record.category}-${record.optionId}`;
      if (statsMap.has(key)) {
        statsMap.get(key)!.count++;
      } else {
        statsMap.set(key, {
          category: record.category,
          optionId: record.optionId,
          title: record.title,
          count: 1,
        });
      }
    }
    
    return Array.from(statsMap.values()).sort((a, b) => b.count - a.count);
  }
}

export const storage = new MemStorage();
