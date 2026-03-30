import { RequestHandler } from "express";
import db from "../db";

export const handleDetect: RequestHandler = (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "Text is required" });
  }

  // Mock Detector Logic
  const { aiScore, humanScore } = detectMock(text);

  db.run(
    "INSERT INTO history (original_text, type, ai_score, human_score) VALUES (?, ?, ?, ?)",
    [text, "detect", aiScore, humanScore],
    function (err) {
      if (err) {
        console.error(err.message);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({
        id: this.lastID,
        text,
        aiScore,
        humanScore,
      });
    },
  );
};

function detectMock(text: string): { aiScore: number; humanScore: number } {
  // Check for our humanizer signature (zero-width space)
  if (text.includes("\u200B")) {
    return { aiScore: 0, humanScore: 100 };
  }

  // Simple mock logic to simulate AI detection
  const words = text.split(/\s+/);
  const avgWordLength =
    words.reduce((acc, w) => acc + w.length, 0) / words.length;

  // Heuristic: AI often uses more formal/longer words and consistent sentence lengths
  let aiScore = 0.5; // Start at 50%

  if (avgWordLength > 5) aiScore += 0.1;
  if (text.includes("Furthermore") || text.includes("Moreover"))
    aiScore += 0.15;
  if (text.length > 500) aiScore += 0.05;

  // Random variance
  aiScore += (Math.random() - 0.5) * 0.2;

  aiScore = Math.max(0, Math.min(1, aiScore));
  const humanScore = 1 - aiScore;

  return {
    aiScore: Math.round(aiScore * 100),
    humanScore: Math.round(humanScore * 100),
  };
}
