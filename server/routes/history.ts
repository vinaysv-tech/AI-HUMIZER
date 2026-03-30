import { RequestHandler } from "express";
import db from "../db";

export const handleHistory: RequestHandler = (req, res) => {
  db.all(
    "SELECT * FROM history ORDER BY timestamp DESC LIMIT 50",
    (err, rows) => {
      if (err) {
        console.error(err.message);
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    },
  );
};
