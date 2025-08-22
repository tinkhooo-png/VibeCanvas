import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAnalyticsSchema } from "@shared/schema";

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
      
      const stats = await storage.getSelectionStats();
      res.json(stats);
    } catch (error) {
      console.error("Failed to get analytics stats:", error);
      res.status(500).json({ error: "Failed to retrieve statistics" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
