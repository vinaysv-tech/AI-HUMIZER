import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, "../database.json");

interface HistoryItem {
  id: number;
  original_text: string;
  processed_text: string | null;
  type: "humanize" | "detect";
  ai_score: number | null;
  human_score: number | null;
  timestamp: string;
}

class Database {
  private data: HistoryItem[] = [];

  constructor() {
    this.load();
  }

  private load() {
    if (fs.existsSync(dbPath)) {
      try {
        const content = fs.readFileSync(dbPath, "utf-8");
        this.data = JSON.parse(content);
      } catch (e) {
        console.error("Error loading database", e);
        this.data = [];
      }
    }
  }

  private save() {
    try {
      fs.writeFileSync(dbPath, JSON.stringify(this.data, null, 2));
    } catch (e) {
      console.error("Error saving database", e);
    }
  }

  run(query: string, params: any[], callback?: (err: Error | null) => void) {
    // Simplified run for INSERT
    if (query.startsWith("INSERT")) {
      const item: HistoryItem = {
        id: Date.now(),
        original_text: params[0],
        processed_text: params[1] || null,
        type: params[2] || params[1], // Handle different param orders
        ai_score: null,
        human_score: null,
        timestamp: new Date().toISOString(),
      };

      // Adjust for detect type
      if (params.length > 3) {
        item.type = params[1];
        item.ai_score = params[2];
        item.human_score = params[3];
        item.processed_text = null;
      }

      this.data.push(item);
      this.save();
      if (callback) callback.call({ lastID: item.id }, null);
    } else if (callback) {
      callback(null);
    }
  }

  all(
    query: string,
    callback: (err: Error | null, rows: HistoryItem[]) => void,
  ) {
    // Simplified all for SELECT
    const sorted = [...this.data]
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      )
      .slice(0, 50);
    callback(null, sorted);
  }
}

const db = new Database();

export default db;
