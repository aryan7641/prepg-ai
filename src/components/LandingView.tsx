import React from "react";
import Orb from "./Orb.tsx";
import { Sparkles, BrainCircuit, ChevronRight } from "lucide-react";

interface LandingViewProps {
  onStart: () => void;
}

export default function LandingView({ onStart }: LandingViewProps) {
  return (
    <div id="landing-view" className="flex flex-col items-center justify-between min-h-[90vh] px-6 pt-16 pb-12 text-center animate-fade-in">
      {/* Mini Top Brand Tagline */}
      <div id="brand-header" className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/60 font-mono tracking-wider shadow-sm">
        <BrainCircuit className="w-4 h-4 text-indigo-400 animate-pulse" />
        <span className="font-semibold text-white/80">PREPG.AI</span>
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
        <span className="text-white/40 font-sans font-normal lowercase">v1.1 core</span>
      </div>

      {/* Main Hero Space with generous vertical breathing room */}
      <div id="hero-main" className="flex flex-col items-center gap-8 my-auto py-8">
        {/* Pulsating Hero AI Orb with dynamic backdrop scale */}
        <div id="hero-orb" className="relative group cursor-pointer p-4 transition-transform duration-500 hover:scale-[1.03]" onClick={onStart}>
          <Orb intensity="idle" size="lg" />
          <div className="absolute inset-0 rounded-full bg-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl pointer-events-none" />
        </div>

        {/* Premium Display Typography */}
        <div id="hero-titles" className="space-y-4 max-w-xl">
          <h1 className="text-5xl md:text-6xl font-medium font-display tracking-tight text-white leading-[1.1]">
            Preparation.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white/90 to-emerald-400">
              Understood.
            </span>
          </h1>
          <p className="text-white/50 text-xs md:text-sm font-light tracking-wide max-w-sm mx-auto leading-relaxed">
            An elite cognitive companion for competitive medical aspirants. Calibrate your strategy around your existing resources in real time.
          </p>
        </div>
      </div>

      {/* Primary CTA and Bottom Meta */}
      <div id="hero-footer" className="w-full max-w-md flex flex-col items-center gap-6 mt-auto">
        <button
          id="btn-start-assessment"
          onClick={onStart}
          className="w-full max-w-xs flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-white/95 active:scale-[0.98] transition-all duration-300 shadow-[0_0_35px_rgba(99,102,241,0.25)] group cursor-pointer"
        >
          <span>Begin Diagnosis</span>
          <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        {/* High-Fidelity Strategic Badges */}
        <div id="hero-strategic-badges" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[9px] text-white/30 font-mono tracking-wider border-t border-white/5 pt-4 w-full">
          <span className="flex items-center gap-1"><Sparkles className="w-2.5 h-2.5 text-indigo-400" /> DEEP CALIBRATION</span>
          <span>•</span>
          <span>NEET PG SPECIFIC</span>
          <span>•</span>
          <span>ZERO PRESCRIBED STACK</span>
        </div>

        <p className="text-white/30 text-[10px] font-light tracking-wide">
          Takes ~2 minutes • Tailored response synthesis
        </p>
      </div>
    </div>
  );
}
