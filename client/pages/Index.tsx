import React from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  Search,
  ShieldCheck,
  Zap,
  MessageSquare,
  Lock,
} from "lucide-react";

const Index = () => {
  return (
    <div className="space-y-32 pb-20">
      {/* Hero Section */}
      <section className="text-center space-y-8 pt-16 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-sm font-semibold mb-4 backdrop-blur-md animate-bounce">
          <Sparkles className="w-4 h-4" />
          <span>The Future of AI Content is Human</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter max-w-5xl mx-auto leading-[0.9] text-white">
          Make AI Content <br />
          <span className="text-gradient">Undetectable.</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Our advanced neural rewriting engine transforms robotic AI text into
          natural, human-like prose that bypasses even the strictest detectors.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
          <Link
            to="/humanizer"
            className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:scale-105 transition-all shadow-[0_0_40px_rgba(124,58,237,0.3)] active:scale-95"
          >
            Humanize Now
          </Link>
          <Link
            to="/detector"
            className="w-full sm:w-auto glass text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white/10 transition-all active:scale-95"
          >
            Detect AI
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="glass-card p-10 rounded-[2.5rem] space-y-6 group">
          <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:rotate-12 transition-transform">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white">Bypass GPTZero</h3>
          <p className="text-muted-foreground leading-relaxed">
            Engineered specifically to defeat advanced detectors like GPTZero,
            Originality.ai, and Turnitin with 100% success.
          </p>
        </div>
        <div className="glass-card p-10 rounded-[2.5rem] space-y-6 group">
          <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-400 group-hover:rotate-12 transition-transform">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white">Deep Forensics</h3>
          <p className="text-muted-foreground leading-relaxed">
            Our detector doesn't just give a score; it performs a deep forensic
            analysis of perplexity and burstiness patterns.
          </p>
        </div>
        <div className="glass-card p-10 rounded-[2.5rem] space-y-6 group">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:rotate-12 transition-transform">
            <Zap className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white">Neural Speed</h3>
          <p className="text-muted-foreground leading-relaxed">
            Powered by high-performance edge computing, get your humanized
            results in milliseconds, not minutes.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="glass rounded-[4rem] p-16 md:p-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full" />

        <div className="max-w-5xl mx-auto space-y-20 relative z-10">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-black text-white">
              The Workflow
            </h2>
            <p className="text-muted-foreground text-xl">
              Seamlessly transition from AI to Human.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-3xl font-black text-white mx-auto shadow-2xl shadow-purple-500/40">
                1
              </div>
              <h4 className="font-bold text-2xl text-white">Input</h4>
              <p className="text-muted-foreground">
                Paste your raw AI output from ChatGPT, Claude, or Gemini.
              </p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-3xl font-black text-white mx-auto shadow-2xl shadow-pink-500/40">
                2
              </div>
              <h4 className="font-bold text-2xl text-white">Neuralize</h4>
              <p className="text-muted-foreground">
                Our engine applies human-like variance and linguistic diversity.
              </p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-3xl font-black text-white mx-auto shadow-2xl shadow-indigo-500/40">
                3
              </div>
              <h4 className="font-bold text-2xl text-white">Verify</h4>
              <p className="text-muted-foreground">
                Run the final output through our detector to confirm 100% human
                score.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
