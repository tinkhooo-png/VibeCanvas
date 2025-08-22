import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAnalyticsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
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
