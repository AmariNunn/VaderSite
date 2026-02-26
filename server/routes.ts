import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      const result = contactFormSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({
          message: "Invalid form data",
          errors: result.error.flatten(),
        });
      }
      await storage.saveContactMessage(result.data);
      return res.json({ success: true });
    } catch {
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}