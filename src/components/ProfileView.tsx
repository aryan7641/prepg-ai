import React from "react";
import { PrepProfile } from "../types.ts";
import { ShieldAlert, CheckCircle2, TrendingUp, Sparkles, BookOpen, Clock, Activity, RotateCw, ArrowRight } from "lucide-react";

interface ProfileViewProps {
  profile: PrepProfile;
  userName: string;
  onNext: () => void;
}

export default function ProfileView({ profile, userName, onNext }: ProfileViewProps) {
  const { studyStyle, strengths, weaknesses, currentWorkflow, opportunityAreas, metrics } = profile;

  // Icons lookup map
  const getMetricIcon = (category: string) => {
    switch (category) {
      case "INTENSITY":
        return <Clock className="w-4 h-4 text-emerald-400" />;
      case "ECOSYSTEM":
        return <BookOpen className="w-4 h-4 text-indigo-400" />;
      case "RETENTION":
        return <RotateCw className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: "12s" }} />;
      case "ASSESSMENT":
        return <Activity className="w-4 h-4 text-indigo-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div id="profile-container" className="flex flex-col gap-8 text-zinc-100 max-w-xl mx-auto w-full px-4 py-4 animate-fade-in">
      
      {/* Top Welcome Title */}
      <div id="profile-welcome" className="text-center space-y-2">
        <div className="flex justify-center mb-3">
          {/* Miniature abstract orb */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-600 to-emerald-400 blur-sm opacity-40 animate-pulse absolute" />
          <div className="w-12 h-12 rounded-full border border-white/10 bg-[#050505]/80 backdrop-blur flex items-center justify-center relative shadow-lg">
            <Sparkles className="w-5 h-5 text-indigo-400" />
          </div>
        </div>
        <p className="text-xs text-white/50 font-mono tracking-wider">I see your path, {userName || "Aryan"}.</p>
        <h2 className="text-3xl font-medium font-display tracking-tight text-white">Your Preparation Profile</h2>
      </div>

      {/* Evocative Study Style Persona */}
      <div id="study-style-badge" className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 text-center shadow-md">
        <span className="text-[10px] text-indigo-400 font-mono tracking-widest block mb-1">COGNITIVE STYLE</span>
        <h3 className="text-lg font-medium text-white tracking-wide">{studyStyle}</h3>
      </div>

      {/* Grid of the Four Figma Metric Cards */}
      <div id="metrics-grid" className="grid grid-cols-2 gap-4">
        {/* Metric 1: Study Volume (INTENSITY) */}
        <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between h-28 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-white/30 font-mono tracking-widest font-bold">INTENSITY</span>
            {getMetricIcon("INTENSITY")}
          </div>
          <div>
            <span className="text-xs text-white/50 block font-light">{metrics.studyVolume?.label || "Study Volume"}</span>
            <span className="text-base font-medium text-white font-display mt-0.5 block">{metrics.studyVolume?.value || "6h/day"}</span>
          </div>
        </div>

        {/* Metric 2: Primary Source (ECOSYSTEM) */}
        <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between h-28 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-white/30 font-mono tracking-widest font-bold">ECOSYSTEM</span>
            {getMetricIcon("ECOSYSTEM")}
          </div>
          <div>
            <span className="text-xs text-white/50 block font-light">{metrics.primarySource?.label || "Primary Source"}</span>
            <span className="text-base font-medium text-white font-display mt-0.5 block">{metrics.primarySource?.value || "Marrow"}</span>
          </div>
        </div>

        {/* Metric 3: Revision Cycle (RETENTION) */}
        <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between h-28 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-white/30 font-mono tracking-widest font-bold">RETENTION</span>
            {getMetricIcon("RETENTION")}
          </div>
          <div>
            <span className="text-xs text-white/50 block font-light">{metrics.revisionCycle?.label || "Revision Cycle"}</span>
            <span className="text-base font-medium text-white font-display mt-0.5 block truncate">{metrics.revisionCycle?.value || "1 Cycle"}</span>
          </div>
        </div>

        {/* Metric 4: Mock GT Frequency (ASSESSMENT) */}
        <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col justify-between h-28 glass-panel-hover">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-white/30 font-mono tracking-widest font-bold">ASSESSMENT</span>
            {getMetricIcon("ASSESSMENT")}
          </div>
          <div>
            <span className="text-xs text-white/50 block font-light">{metrics.mockGtFrequency?.label || "Mock GT Frequency"}</span>
            <span className="text-base font-medium text-white font-display mt-0.5 block">{metrics.mockGtFrequency?.value || "Bi-weekly"}</span>
          </div>
        </div>
      </div>

      {/* Core Insights Blocks: Strengths & Weaknesses */}
      <div id="insights-blocks" className="space-y-4">
        {/* Current Workflow */}
        <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10">
          <span className="text-[10px] text-white/40 font-mono tracking-wider block mb-2">CURRENT WORKFLOW ANALYSIS</span>
          <p className="text-sm text-white/75 font-light leading-relaxed">{currentWorkflow}</p>
        </div>

        {/* Strengths */}
        <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 space-y-2">
          <span className="text-[10px] text-emerald-400 font-mono tracking-wider block font-bold">KEY COGNITIVE STRENGTHS</span>
          <ul className="space-y-2">
            {strengths.map((str, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70 font-light">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses / Opportunities */}
        <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 space-y-2">
          <span className="text-[10px] text-rose-400 font-mono tracking-wider block font-bold">COGNITIVE SLOTS / FRICTIONS</span>
          <ul className="space-y-2">
            {weaknesses.map((weak, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70 font-light">
                <ShieldAlert className="w-4.5 h-4.5 text-rose-500 shrink-0 mt-0.5" />
                <span>{weak}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actionable Opportunities */}
        <div className="p-5 rounded-3xl bg-indigo-500/[0.05] border border-indigo-500/20 space-y-2">
          <span className="text-[10px] text-indigo-400 font-mono tracking-wider block font-bold">TACTICAL OPPORTUNITIES</span>
          <ul className="space-y-2">
            {opportunityAreas.map((opp, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70 font-light">
                <TrendingUp className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
                <span>{opp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom strategic footer & CTA */}
      <div id="profile-actions" className="flex flex-col items-center gap-6 mt-4">
        <p className="text-white/40 text-xs text-center leading-relaxed font-light max-w-sm">
          We analyzed your strategy. <span className="text-white font-medium">We will enhance it, not replace it.</span>
        </p>

        <button
          id="btn-show-improvement"
          onClick={onNext}
          className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-white/90 active:scale-[0.98] transition-all duration-300 shadow-md group cursor-pointer"
        >
          <span>Show Improvement Plan</span>
          <ArrowRight className="w-4 h-4 text-black transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
