import React, { useEffect, useState } from "react";
import {
  History as HistoryIcon,
  Sparkles,
  Search,
  Clock,
  ChevronRight,
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface HistoryItem {
  id: number;
  original_text: string;
  processed_text: string | null;
  type: "humanize" | "detect";
  ai_score: number | null;
  human_score: number | null;
  timestamp: string;
}

const History = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch("/api/history");
        if (!response.ok) throw new Error("Failed to fetch history");
        const data = await response.json();
        setHistory(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 shadow-xl">
          <HistoryIcon className="w-8 h-8 text-purple-400" />
        </div>
        <div>
          <h1 className="text-4xl font-black text-white">
            Neural <span className="text-gradient">Archive</span>
          </h1>
          <p className="text-muted-foreground">
            Your past humanization and detection tasks.
          </p>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-32 glass rounded-[3rem] space-y-6 border-dashed border-white/10">
          <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto">
            <HistoryIcon className="w-12 h-12 text-white/10" />
          </div>
          <div className="space-y-2">
            <p className="text-white/40 text-xl font-bold">
              No activity recorded yet.
            </p>
            <p className="text-white/20">
              Start by humanizing or detecting some text!
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6">
          {history.map((item) => (
            <div key={item.id} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-8 rounded-3xl glass-card flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div
                    className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg",
                      item.type === "humanize"
                        ? "bg-purple-500/20 text-purple-400 shadow-purple-500/10"
                        : "bg-indigo-500/20 text-indigo-400 shadow-indigo-500/10",
                    )}
                  >
                    {item.type === "humanize" ? (
                      <Sparkles className="w-7 h-7" />
                    ) : (
                      <Search className="w-7 h-7" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-black text-xl text-white capitalize">
                      {item.type} Task
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-white/40 font-medium">
                      <Clock className="w-4 h-4" />
                      {format(new Date(item.timestamp), "MMM d, yyyy • h:mm a")}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  {item.type === "detect" && item.ai_score !== null && (
                    <div className="text-right">
                      <div className="text-[10px] text-white/40 uppercase font-black tracking-widest mb-1">
                        AI Score
                      </div>
                      <div
                        className={cn(
                          "text-2xl font-black",
                          item.ai_score > 50
                            ? "text-red-400"
                            : "text-green-400",
                        )}
                      >
                        {item.ai_score}%
                      </div>
                    </div>
                  )}
                  <div className="max-w-[200px] md:max-w-[300px] truncate text-sm text-white/60 font-medium italic bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                    "{item.original_text}"
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <ChevronRight className="w-6 h-6 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
