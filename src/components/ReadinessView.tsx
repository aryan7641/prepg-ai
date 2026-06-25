import React, { useEffect, useState } from "react";
import { PreparationReadiness } from "../types.ts";
import { Award, Brain, AlertTriangle, RefreshCw, BarChart3, TrendingUp, Sparkles } from "lucide-react";

interface ReadinessViewProps {
  readiness: PreparationReadiness;
  onReset: () => void;
}

export default function ReadinessView({ readiness, onReset }: ReadinessViewProps) {
  const { readinessScore, trackTier, strength, weakness } = readiness;
  const [animatedScore, setAnimatedScore] = useState(0);

  // Elite ticking counter effect on load
  useEffect(() => {
    let start = 0;
    const end = readinessScore || 78;
    if (start === end) return;

    const duration = 1200; // ms
    const incrementTime = Math.abs(Math.floor(duration / end));

    const timer = setInterval(() => {
      start += 1;
      setAnimatedScore(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [readinessScore]);

  return (
    <div id="readiness-container" className="flex flex-col gap-8 text-zinc-100 max-w-xl mx-auto w-full px-4 py-4 animate-fade-in">
      
      {/* Top Header */}
      <div id="readiness-intro" className="text-center space-y-2">
        <p className="text-xs text-white/50 font-mono tracking-wider">DIAGNOSTIC SYNTHESIS</p>
        <h2 className="text-3xl font-medium font-display text-white">How ready am I?</h2>
        <p className="text-white/40 text-xs font-mono">Analyzing current performance and strategy metrics...</p>
      </div>

      {/* Giant Ticking Percentage Dial */}
      <div id="readiness-hero-score" className="flex flex-col items-center justify-center p-8 rounded-3xl bg-white/[0.03] border border-white/10 relative overflow-hidden shadow-xl text-center">
        {/* Dynamic neon backlights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gradient-to-tr from-indigo-600/10 to-emerald-600/15 filter blur-2xl pointer-events-none" />

        <div className="relative">
          <span className="text-7xl md:text-8xl font-medium font-display text-white tracking-tighter block animate-pulse">
            {animatedScore}%
          </span>
          <div className="absolute top-[-5px] right-[-15px] w-2.5 h-2.5 rounded-full bg-indigo-400 animate-ping" />
        </div>

        <div className="mt-4 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-medium text-indigo-300 inline-flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          <span>{trackTier || "You are on track for Top 15k."}</span>
        </div>
      </div>

      {/* Structural Strengths & Weaknesses Cards */}
      <div id="readiness-diagnostics" className="space-y-4">
        
        {/* Strength Card */}
        <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 space-y-2 relative overflow-hidden glass-panel-hover">
          <div className="absolute top-0 left-0 h-full w-1.5 bg-indigo-500" />
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            <span className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase font-bold">CORE STRATEGIC STRENGTH</span>
          </div>
          <h4 className="text-sm font-medium text-white tracking-wide">{strength?.title || "High Consistency"}</h4>
          <p className="text-xs text-white/60 leading-relaxed font-light">{strength?.description || "Your performance is in the top 5% of active users."}</p>
        </div>

        {/* Weakness Card */}
        <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 space-y-2 relative overflow-hidden glass-panel-hover">
          <div className="absolute top-0 left-0 h-full w-1.5 bg-rose-500" />
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-rose-400" />
            <span className="text-[10px] text-rose-400 font-mono tracking-widest uppercase font-bold">TACTICAL FRICTION</span>
          </div>
          <h4 className="text-sm font-medium text-white tracking-wide">{weakness?.title || "Medicine Depth"}</h4>
          <p className="text-xs text-white/60 leading-relaxed font-light">{weakness?.description || "Requires intensive targeted retrieval reviews."}</p>
        </div>

      </div>

      {/* Pro-Integrity Disclaimer Box (Never Guarantee Rank rule!) */}
      <div className="p-4 rounded-3xl bg-amber-950/10 border border-amber-500/10 flex gap-3 items-start shadow-inner">
        <AlertTriangle className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-[10px] text-white/50 leading-relaxed font-light">
          <span className="text-amber-400 font-semibold uppercase block mb-1">PROGNOSTIC DISCLAIMER</span>
          Predictions represent mathematical model trends calibrated to your study style, GT schedule, and revision patterns. PrePG.AI never guarantees specific rank outcomes in the final competitive board examination.
        </p>
      </div>

      {/* Reset/Tweak Strategic Loop CTA */}
      <div id="readiness-actions" className="flex flex-col items-center gap-4 mt-2">
        <button
          id="btn-update-strategy"
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-indigo-500/30 text-white font-medium active:scale-[0.98] transition-all duration-300 shadow-md group cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 text-indigo-400 transition-transform duration-500 group-hover:rotate-180" />
          <span>Update After Next Test</span>
        </button>

        <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase text-center">
          RE-CALIBRATE PROFILES AT ANY TIME ON THE STRATEGY BOARD
        </span>
      </div>

    </div>
  );
}
