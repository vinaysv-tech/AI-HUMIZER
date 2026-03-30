import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleHumanize } from "./routes/humanize";
import { handleDetect } from "./routes/detect";
import { handleHistory } from "./routes/history";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  // AI Humanizer & Detector routes
  app.post("/api/humanize", handleHumanize);
  app.post("/api/detect", handleDetect);
  app.get("/api/history", handleHistory);

  return app;
}
