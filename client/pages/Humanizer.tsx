import React, { useState } from "react";
import { Sparkles, Copy, Check, RotateCcw, Loader2 } from "lucide-react";
import { toast } from "sonner";

const Humanizer = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleHumanize = async () => {
    if (!input.trim()) {
      toast.error("Please enter some text to humanize");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/humanize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });

      if (!response.ok) throw new Error("Failed to humanize text");

      const data = await response.json();
      setOutput(data.humanizedText);
      toast.success("Text humanized successfully!");
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while humanizing text");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setInput("");
    setOutput("");
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black flex items-center gap-3 text-white">
            <Sparkles className="w-10 h-10 text-purple-500" />
            Neural <span className="text-gradient">Humanizer</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Inject human soul into robotic AI text.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={reset}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl glass hover:bg-white/10 transition-all font-bold text-white active:scale-95"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-purple-400">
              Source AI Text
            </label>
            <span className="text-xs font-medium text-muted-foreground bg-white/5 px-2 py-1 rounded-md">
              {input.length} chars
            </span>
          </div>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-[2rem] blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your AI-generated text here..."
              className="relative w-full h-[450px] p-8 rounded-[2rem] glass-card resize-none focus:outline-none text-white placeholder:text-white/20 leading-relaxed text-lg"
            />
          </div>
          <button
            onClick={handleHumanize}
            disabled={isLoading || !input.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transition-all shadow-2xl shadow-purple-500/20 active:scale-95"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Neuralizing...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Humanize Now
              </>
            )}
          </button>
        </div>

        {/* Output Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <label className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400">
              Humanized Result
            </label>
            {output && (
              <button
                onClick={copyToClipboard}
                className="text-xs font-bold flex items-center gap-2 text-white bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-all"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                {copied ? "Copied!" : "Copy Text"}
              </button>
            )}
          </div>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-[2rem] blur opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative w-full h-[450px] p-8 rounded-[2rem] glass overflow-y-auto whitespace-pre-wrap text-white/90 leading-relaxed text-lg scrollbar-hide">
              {output ? (
                output
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20 p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                    <Sparkles className="w-10 h-10 opacity-20" />
                  </div>
                  <p className="text-xl font-medium">
                    Your humanized text will appear here.
                  </p>
                  <p className="text-sm mt-2">
                    Ready to bypass GPTZero and other detectors.
                  </p>
                </div>
              )}
            </div>
          </div>
          <div className="p-6 rounded-2xl glass-card border-purple-500/20 text-sm text-purple-200 flex gap-4 items-start">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
            <p className="leading-relaxed">
              <span className="font-bold text-white">Pro Tip:</span> Our engine
              applies advanced linguistic variance, ensuring your content is
              flagged as{" "}
              <span className="text-green-400 font-bold">100% Human</span> by
              all major AI detection systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Humanizer;
