import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAnalyticsSchema, insertProjectCreationSchema, insertSessionStatsSchema, insertContentItemSchema, updateContentItemSchema } from "@shared/schema";
import { GitHubService } from "./github-service";
import { WebsiteGenerator } from "./website-generator";
import type { DesignSystem } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Admin authentication
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Pinwheel";
  
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { password } = req.body;
      if (password === ADMIN_PASSWORD) {
        // Set admin session
        (req as any).session.isAdmin = true;
        res.json({ success: true });
      } else {
        res.status(401).json({ error: "잘못된 비밀번호입니다" });
      }
    } catch (error) {
      console.error("Admin login error:", error);
      res.status(500).json({ error: "로그인 중 오류가 발생했습니다" });
    }
  });
  
  app.get("/api/admin/check", async (req, res) => {
    const isAdmin = (req as any).session?.isAdmin || false;
    res.json({ isAdmin });
  });
  
  app.post("/api/admin/logout", async (req, res) => {
    (req as any).session.isAdmin = false;
    res.json({ success: true });
  });

  // Analytics endpoints
  app.post("/api/analytics/selection", async (req, res) => {
    try {
      const validated = insertAnalyticsSchema.parse(req.body);
      const record = await storage.recordSelection(validated);
      res.json(record);
    } catch (error) {
      console.error("Failed to record selection:", error);
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  app.get("/api/analytics/stats", async (req, res) => {
    try {
      // Check admin authentication
      const isAdmin = (req as any).session?.isAdmin || false;
      if (!isAdmin) {
        return res.status(401).json({ error: "관리자 권한이 필요합니다" });
      }
      
      const selectionStats = await storage.getSelectionStats();
      const projectStats = await storage.getProjectStats();
      const sessionStats = await storage.getSessionStats();
      
      res.json({
        selections: selectionStats,
        projects: projectStats,
        sessions: sessionStats,
      });
    } catch (error) {
      console.error("Failed to get analytics stats:", error);
      res.status(500).json({ error: "Failed to retrieve statistics" });
    }
  });

  // Project creation tracking
  app.post("/api/analytics/project", async (req, res) => {
    try {
      const validated = insertProjectCreationSchema.parse(req.body);
      const record = await storage.recordProjectCreation(validated);
      res.json(record);
    } catch (error) {
      console.error("Failed to record project creation:", error);
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  // Session tracking
  app.post("/api/analytics/session", async (req, res) => {
    try {
      const validated = insertSessionStatsSchema.parse(req.body);
      const record = await storage.recordSession(validated);
      res.json(record);
    } catch (error) {
      console.error("Failed to record session:", error);
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  // Content Management APIs
  
  // Get all content items
  app.get("/api/content", async (req, res) => {
    try {
      const category = req.query.category as string;
      const items = category ? 
        await storage.getContentItemsByCategory(category) :
        await storage.getAllContentItems();
      res.json(items);
    } catch (error) {
      console.error("Failed to get content items:", error);
      res.status(500).json({ error: "Failed to retrieve content items" });
    }
  });

  // Get single content item by key
  app.get("/api/content/:key", async (req, res) => {
    try {
      const { key } = req.params;
      const item = await storage.getContentItem(key);
      if (!item) {
        return res.status(404).json({ error: "Content item not found" });
      }
      res.json(item);
    } catch (error) {
      console.error("Failed to get content item:", error);
      res.status(500).json({ error: "Failed to retrieve content item" });
    }
  });

  // Create content item (Admin only)
  app.post("/api/content", async (req, res) => {
    try {
      // Check admin authentication
      const isAdmin = (req as any).session?.isAdmin || false;
      if (!isAdmin) {
        return res.status(401).json({ error: "관리자 권한이 필요합니다" });
      }

      const validated = insertContentItemSchema.parse(req.body);
      const item = await storage.createContentItem(validated);
      res.json(item);
    } catch (error) {
      console.error("Failed to create content item:", error);
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  // Update content item (Admin only)
  app.put("/api/content/:key", async (req, res) => {
    try {
      // Check admin authentication
      const isAdmin = (req as any).session?.isAdmin || false;
      if (!isAdmin) {
        return res.status(401).json({ error: "관리자 권한이 필요합니다" });
      }

      const { key } = req.params;
      const validated = updateContentItemSchema.parse(req.body);
      const item = await storage.updateContentItem(key, validated);
      
      if (!item) {
        return res.status(404).json({ error: "Content item not found" });
      }
      
      res.json(item);
    } catch (error) {
      console.error("Failed to update content item:", error);
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  // Delete content item (Admin only)
  app.delete("/api/content/:key", async (req, res) => {
    try {
      // Check admin authentication
      const isAdmin = (req as any).session?.isAdmin || false;
      if (!isAdmin) {
        return res.status(401).json({ error: "관리자 권한이 필요합니다" });
      }

      const { key } = req.params;
      const deleted = await storage.deleteContentItem(key);
      
      if (!deleted) {
        return res.status(404).json({ error: "Content item not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Failed to delete content item:", error);
      res.status(500).json({ error: "Failed to delete content item" });
    }
  });

  // Website deployment endpoint
  app.post("/api/deploy-website", async (req, res) => {
    try {
      const { designSystem, projectDescription, repositoryName } = req.body;
      
      if (!designSystem || !projectDescription || !repositoryName) {
        return res.status(400).json({ error: "디자인 시스템, 프로젝트 설명, 저장소 이름이 필요합니다" });
      }

      // Get current GitHub user
      const user = await GitHubService.getCurrentUser();
      
      // Create repository
      const repo = await GitHubService.createRepository({
        name: repositoryName,
        description: projectDescription,
        isPrivate: false
      });

      // Generate website files
      const website = WebsiteGenerator.generateWebsite(designSystem as DesignSystem, projectDescription);

      // Upload files to repository
      await GitHubService.uploadFiles(user.login, repositoryName, website.files);

      // Enable GitHub Pages
      const pages = await GitHubService.enableGitHubPages(user.login, repositoryName);

      res.json({
        success: true,
        repository: repo,
        website: pages,
        files: website.files.map(f => ({ path: f.path, size: f.content.length }))
      });
    } catch (error) {
      console.error("Failed to deploy website:", error);
      res.status(500).json({ 
        error: "웹사이트 배포 중 오류가 발생했습니다",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get GitHub user info
  app.get("/api/github/user", async (req, res) => {
    try {
      const user = await GitHubService.getCurrentUser();
      res.json(user);
    } catch (error) {
      console.error("Failed to get GitHub user:", error);
      res.status(500).json({ 
        error: "GitHub 사용자 정보를 가져올 수 없습니다",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
