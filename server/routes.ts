import type { Express } from "express";
import type { Server } from "http";
import { readFileSync } from "fs";
import { join } from "path";
import { api } from "@shared/routes";
import { z } from "zod";
import type { ContactMessage } from "@shared/types";

// Load static data
function loadData<T>(filename: string): T {
  const filePath = join(process.cwd(), "assets", "data", filename);
  const content = readFileSync(filePath, "utf-8");
  return JSON.parse(content) as T;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Serve static data
  app.get(api.skills.list.path, async (_req, res) => {
    try {
      const skills = loadData("skills.json");
      res.json(skills);
    } catch (error) {
      console.error("Error loading skills:", error);
      res.status(500).json({ message: "Failed to load skills" });
    }
  });

  app.get(api.projects.list.path, async (_req, res) => {
    try {
      const projects = loadData("projects.json");
      res.json(projects);
    } catch (error) {
      console.error("Error loading projects:", error);
      res.status(500).json({ message: "Failed to load projects" });
    }
  });

  app.get(api.experience.list.path, async (_req, res) => {
    try {
      const experience = loadData("experience.json");
      res.json(experience);
    } catch (error) {
      console.error("Error loading experience:", error);
      res.status(500).json({ message: "Failed to load experience" });
    }
  });

  app.get(api.testimonials.list.path, async (_req, res) => {
    try {
      const testimonials = loadData("testimonials.json");
      res.json(testimonials);
    } catch (error) {
      console.error("Error loading testimonials:", error);
      res.status(500).json({ message: "Failed to load testimonials" });
    }
  });

  // Contact form submission (just logs for now, can integrate with email service later)
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      
      // Log the message (in production, you'd send an email or save to a service)
      console.log("New contact message:", {
        name: input.name,
        email: input.email,
        phone: input.phone,
        message: input.message,
        timestamp: new Date().toISOString(),
      });

      // Return success response
      res.status(201).json({
        success: true,
        message: "Thank you for your message! I'll get back to you soon.",
        data: input,
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Error processing contact form:", err);
      res.status(500).json({ message: "Failed to process message" });
    }
  });

  return httpServer;
}
