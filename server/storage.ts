import { 
  type User, 
  type InsertUser, 
  type SelectionAnalyticsRecord, 
  type InsertAnalytics,
  type ProjectCreationRecord,
  type InsertProjectCreation,
  type SessionStatsRecord,
  type InsertSessionStats,
  type ContentItem,
  type InsertContentItem,
  type UpdateContentItem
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
  // Content management methods
  getContentItem(key: string): Promise<ContentItem | undefined>;
  getAllContentItems(): Promise<ContentItem[]>;
  getContentItemsByCategory(category: string): Promise<ContentItem[]>;
  createContentItem(content: InsertContentItem): Promise<ContentItem>;
  updateContentItem(key: string, content: UpdateContentItem): Promise<ContentItem | undefined>;
  deleteContentItem(key: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private analytics: Array<SelectionAnalyticsRecord>;
  private projects: Array<ProjectCreationRecord>;
  private sessions: Array<SessionStatsRecord>;
  private contentItems: Map<string, ContentItem>;

  constructor() {
    this.users = new Map();
    this.analytics = [];
    this.projects = [];
    this.sessions = [];
    this.contentItems = new Map();
    
    // Initialize with some default content
    this.initializeDefaultContent();
  }
  
  private async initializeDefaultContent() {
    const defaultContent: InsertContentItem[] = [
      {
        key: "homepage_title",
        type: "text",
        value: "바이브 캔버스",
        description: "홈페이지 메인 제목",
        category: "homepage"
      },
      {
        key: "homepage_subtitle",
        type: "text",
        value: "치킨 한마리 먹을 돈으로 만드는 AI",
        description: "홈페이지 서브 제목",
        category: "homepage"
      },
      {
        key: "homepage_description",
        type: "text",
        value: "8번의 클릭 만으로 나만의 웹 사이트를 만들어보세요.",
        description: "홈페이지 설명",
        category: "homepage"
      }
    ];

    for (const content of defaultContent) {
      await this.createContentItem(content);
    }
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

  // Content management methods
  async getContentItem(key: string): Promise<ContentItem | undefined> {
    return this.contentItems.get(key);
  }

  async getAllContentItems(): Promise<ContentItem[]> {
    return Array.from(this.contentItems.values()).sort((a, b) => 
      b.updatedAt.getTime() - a.updatedAt.getTime()
    );
  }

  async getContentItemsByCategory(category: string): Promise<ContentItem[]> {
    return Array.from(this.contentItems.values())
      .filter(item => item.category === category)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  async createContentItem(content: InsertContentItem): Promise<ContentItem> {
    const item: ContentItem = {
      id: Array.from(this.contentItems.values()).length + 1,
      ...content,
      category: content.category || null,
      description: content.description || null,
      updatedAt: new Date(),
    };
    this.contentItems.set(content.key, item);
    return item;
  }

  async updateContentItem(key: string, content: UpdateContentItem): Promise<ContentItem | undefined> {
    const existingItem = this.contentItems.get(key);
    if (!existingItem) {
      return undefined;
    }

    const updatedItem: ContentItem = {
      ...existingItem,
      ...content,
      category: content.category !== undefined ? content.category || null : existingItem.category,
      description: content.description !== undefined ? content.description || null : existingItem.description,
      updatedAt: new Date(),
    };
    this.contentItems.set(key, updatedItem);
    return updatedItem;
  }

  async deleteContentItem(key: string): Promise<boolean> {
    return this.contentItems.delete(key);
  }
}

export const storage = new MemStorage();
