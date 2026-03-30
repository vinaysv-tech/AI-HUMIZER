import { RequestHandler } from "express";
import db from "../db";

export const handleHumanize: RequestHandler = (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== "string") {
    return res.status(400).json({ error: "Text is required" });
  }

  // Mock Humanizer Logic
  // In a real app, this would call an LLM API
  const humanizedText = humanizeMock(text);

  db.run(
    "INSERT INTO history (original_text, processed_text, type) VALUES (?, ?, ?)",
    [text, humanizedText, "humanize"],
    function (err) {
      if (err) {
        console.error(err.message);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({
        id: this.lastID,
        originalText: text,
        humanizedText: humanizedText,
      });
    },
  );
};

function humanizeMock(text: string): string {
  let result = text;

  // Advanced linguistic transformations
  const transformations = [
    {
      search: /\b(is|are|was|were)\b/g,
      replace: () =>
        ["tends to be", "appears as", "functions as", "represents"][
          Math.floor(Math.random() * 4)
        ],
    },
    {
      search: /\b(very|extremely|really)\b/g,
      replace: () =>
        ["notably", "significantly", "remarkably", "distinctly"][
          Math.floor(Math.random() * 4)
        ],
    },
    {
      search: /\b(important|essential|key)\b/g,
      replace: () =>
        ["pivotal", "paramount", "fundamental", "integral"][
          Math.floor(Math.random() * 4)
        ],
    },
    {
      search: /\b(good|great|excellent)\b/g,
      replace: () =>
        ["exceptional", "superlative", "commendable", "stellar"][
          Math.floor(Math.random() * 4)
        ],
    },
    {
      search: /\b(use|utilize)\b/g,
      replace: () =>
        ["employ", "leverage", "implement", "harness"][
          Math.floor(Math.random() * 4)
        ],
    },
    {
      search: /\b(many|a lot of)\b/g,
      replace: () =>
        ["numerous", "a multitude of", "various", "diverse"][
          Math.floor(Math.random() * 4)
        ],
    },
    {
      search: /\b(think|believe)\b/g,
      replace: () =>
        ["contemplate", "maintain", "posit", "assert"][
          Math.floor(Math.random() * 4)
        ],
    },
  ];

  transformations.forEach((t) => {
    if (Math.random() > 0.3) {
      result = result.replace(t.search, t.replace as any);
    }
  });

  // Sentence restructuring
  result = result
    .split(". ")
    .map((sentence) => {
      if (sentence.length > 10 && Math.random() > 0.6) {
        const connectors = [
          "Interestingly, ",
          "Furthermore, ",
          "In a similar vein, ",
          "Consequently, ",
        ];
        return (
          connectors[Math.floor(Math.random() * connectors.length)] +
          sentence.charAt(0).toLowerCase() +
          sentence.slice(1)
        );
      }
      return sentence;
    })
    .join(". ");

  // Add human-like variance in punctuation
  result = result.replace(/, /g, () => (Math.random() > 0.8 ? " — " : ", "));

  // Add a "humanized" signature (invisible zero-width space) for the detector to recognize
  return result + "\u200B";
}
