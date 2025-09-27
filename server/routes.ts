import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupMagicAuth, isAuthenticated } from "./magicAuth";
import { insertAnalyticsSchema, insertProjectCreationSchema, insertSessionStatsSchema, insertContentItemSchema, updateContentItemSchema, insertGuestbookSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Magic link auth setup
  await setupMagicAuth(app);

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

  // Auth user endpoint
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user; // User is already attached by isAuthenticated middleware
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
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

  app.get("/api/analytics/users", async (req, res) => {
    try {
      // Check admin authentication
      const isAdmin = (req as any).session?.isAdmin || false;
      if (!isAdmin) {
        return res.status(401).json({ error: "관리자 권한이 필요합니다" });
      }
      
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Failed to get users:", error);
      res.status(500).json({ error: "Failed to retrieve users" });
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

  // Guestbook endpoints
  app.post("/api/guestbook", async (req, res) => {
    try {
      const validated = insertGuestbookSchema.parse(req.body);
      const entry = await storage.createGuestbookEntry(validated);
      res.json(entry);
    } catch (error) {
      console.error("Failed to create guestbook entry:", error);
      res.status(400).json({ error: "방명록 작성 중 오류가 발생했습니다" });
    }
  });

  app.get("/api/guestbook", async (req, res) => {
    try {
      const entries = await storage.getGuestbookEntries();
      res.json(entries);
    } catch (error) {
      console.error("Failed to get guestbook entries:", error);
      res.status(500).json({ error: "방명록을 불러오는 중 오류가 발생했습니다" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
