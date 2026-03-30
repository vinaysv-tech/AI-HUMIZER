import React, { useState } from "react";
import {
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
  BarChart3,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const Detector = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{
    aiScore: number;
    humanScore: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDetect = async () => {
    if (!input.trim()) {
      toast.error("Please enter some text to analyze");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      if (!response.ok) throw new Error("Failed to analyze text");

      const data = await response.json();
      setResult({ aiScore: data.aiScore, humanScore: data.humanScore });
      toast.success("Analysis complete!");
    } catch (error) {
      console.error(error);
      toast.error("An error occurred during analysis");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-black flex items-center justify-center gap-4 text-white">
          <Search className="w-12 h-12 text-indigo-500" />
          Forensic <span className="text-gradient">Detector</span>
        </h1>
        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
          Unmask AI-generated content with our advanced neural pattern analysis.
        </p>
      </div>

      <div className="space-y-8">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste text to analyze (min 50 words for better accuracy)..."
            className="relative w-full h-[350px] p-8 rounded-[2.5rem] glass-card resize-none focus:outline-none text-white placeholder:text-white/20 leading-relaxed text-lg"
          />
          <div className="absolute bottom-6 right-8 text-xs font-bold text-white/40 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-md">
            {input.split(/\s+/).filter(Boolean).length} words
          </div>
        </div>

        <button
          onClick={handleDetect}
          disabled={isLoading || !input.trim()}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] transition-all shadow-2xl shadow-indigo-500/20 active:scale-95"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Analyzing Neural Patterns...
            </>
          ) : (
            <>
              <BarChart3 className="w-6 h-6" />
              Analyze Content
            </>
          )}
        </button>
      </div>

      {result && (
        <div className="grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="glass p-10 rounded-[2.5rem] space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[60px] rounded-full" />
            <h3 className="font-black text-2xl flex items-center gap-3 text-white">
              <BarChart3 className="w-6 h-6 text-indigo-400" />
              Probability Analysis
            </h3>

            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex justify-between text-sm font-black uppercase tracking-widest">
                  <span className="text-white/60">AI Probability</span>
                  <span
                    className={cn(
                      result.aiScore > 50 ? "text-red-400" : "text-green-400",
                    )}
                  >
                    {result.aiScore}%
                  </span>
                </div>
                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-1 border border-white/10">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(0,0,0,0.5)]",
                      result.aiScore > 50
                        ? "bg-gradient-to-r from-red-500 to-orange-500"
                        : "bg-gradient-to-r from-green-500 to-emerald-500",
                    )}
                    style={{ width: `${result.aiScore}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm font-black uppercase tracking-widest">
                  <span className="text-white/60">Human Probability</span>
                  <span className="text-indigo-400">{result.humanScore}%</span>
                </div>
                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden p-1 border border-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                    style={{ width: `${result.humanScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "glass p-10 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden",
              result.aiScore > 50 ? "border-red-500/20" : "border-green-500/20",
            )}
          >
            <div
              className={cn(
                "absolute inset-0 opacity-5",
                result.aiScore > 50 ? "bg-red-500" : "bg-green-500",
              )}
            />

            {result.aiScore > 50 ? (
              <>
                <div className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center animate-pulse">
                  <AlertCircle className="w-12 h-12 text-red-400" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-4xl font-black text-red-400">
                    Likely AI
                  </h3>
                  <p className="text-white/60 mt-4 text-lg leading-relaxed">
                    This text exhibits high regularity and low perplexity,
                    characteristic of large language models.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center animate-bounce">
                  <CheckCircle2 className="w-12 h-12 text-green-400" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-4xl font-black text-green-400">
                    100% Human
                  </h3>
                  <p className="text-white/60 mt-4 text-lg leading-relaxed">
                    Natural linguistic variance and complex sentence structures
                    detected. This content is authentic.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Detector;
