import { 
  type User, 
  type InsertUser, 
  type SelectionAnalyticsRecord, 
  type InsertAnalytics,
  type ProjectCreationRecord,
  type InsertProjectCreation,
  type SessionStatsRecord,
  type InsertSessionStats
} from "@shared/schema";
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
  // Project tracking methods
  recordProjectCreation(project: InsertProjectCreation): Promise<ProjectCreationRecord>;
  getProjectStats(): Promise<Array<{ projectDescription: string; selectionCount: number; createdAt: Date }>>;
  // Session tracking methods
  recordSession(session: InsertSessionStats): Promise<SessionStatsRecord>;
  getSessionStats(): Promise<{ totalSessions: number; completedWizards: number; recentSessions: Array<SessionStatsRecord> }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private analytics: Array<SelectionAnalyticsRecord>;
  private projects: Array<ProjectCreationRecord>;
  private sessions: Array<SessionStatsRecord>;

  constructor() {
    this.users = new Map();
    this.analytics = [];
    this.projects = [];
    this.sessions = [];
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

  async recordProjectCreation(project: InsertProjectCreation): Promise<ProjectCreationRecord> {
    const record: ProjectCreationRecord = {
      id: this.projects.length + 1,
      ...project,
      createdAt: new Date(),
    };
    this.projects.push(record);
    return record;
  }

  async getProjectStats(): Promise<Array<{ projectDescription: string; selectionCount: number; createdAt: Date }>> {
    return this.projects
      .map(p => ({
        projectDescription: p.projectDescription,
        selectionCount: p.selectionCount,
        createdAt: p.createdAt,
      }))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async recordSession(session: InsertSessionStats): Promise<SessionStatsRecord> {
    const record: SessionStatsRecord = {
      id: this.sessions.length + 1,
      userAgent: session.userAgent || null,
      completedWizard: session.completedWizard || "false",
      visitedAt: new Date(),
    };
    this.sessions.push(record);
    return record;
  }

  async getSessionStats(): Promise<{ totalSessions: number; completedWizards: number; recentSessions: Array<SessionStatsRecord> }> {
    const totalSessions = this.sessions.length;
    const completedWizards = this.sessions.filter(s => s.completedWizard === "true").length;
    const recentSessions = this.sessions
      .sort((a, b) => b.visitedAt.getTime() - a.visitedAt.getTime())
      .slice(0, 10);

    return {
      totalSessions,
      completedWizards,
      recentSessions,
    };
  }
}

export const storage = new MemStorage();
