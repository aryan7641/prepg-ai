import React from "react";
import { ImprovementPlan } from "../types.ts";
import { Check, Sparkles, AlertCircle, ArrowRight, BrainCircuit } from "lucide-react";

interface ImprovementPlanViewProps {
  plan: ImprovementPlan;
  onNext: () => void;
}

export default function ImprovementPlanView({ plan, onNext }: ImprovementPlanViewProps) {
  const { title, subtitle, recommendations } = plan;

  return (
    <div id="improvement-plan-container" className="flex flex-col gap-8 text-zinc-100 max-w-xl mx-auto w-full px-4 py-4 animate-fade-in">
      
      {/* Header and Orb Indicator */}
      <div id="plan-header" className="text-center space-y-3">
        <div className="flex justify-center mb-1">
          {/* Circular abstract indicator */}
          <div className="w-12 h-12 rounded-full border border-indigo-500/20 bg-indigo-950/20 backdrop-blur flex items-center justify-center relative shadow-lg">
            <BrainCircuit className="w-5 h-5 text-indigo-400 animate-pulse" />
          </div>
        </div>
        <h2 className="text-3xl font-medium font-display tracking-tight text-white">{title || "Small Changes, Big Impact."}</h2>
        <p className="text-white/50 text-sm font-light max-w-sm mx-auto leading-relaxed">{subtitle}</p>
      </div>

      {/* Main Recommendations List */}
      <div id="recommendations-list" className="space-y-4">
        {recommendations.map((rec, index) => (
          <div
            key={rec.id || index}
            className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 flex gap-4 items-start shadow-md glass-panel-hover"
          >
            {/* Pulsing Green Checked Badge */}
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_15px_rgba(16,185,129,0.15)] animate-[pulse_3s_infinite_ease-in-out]">
              <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3px]" />
            </div>

            {/* Core textual details */}
            <div className="space-y-1">
              <h4 className="text-sm font-medium text-white tracking-wide">{rec.title}</h4>
              <p className="text-xs text-white/60 leading-relaxed font-light">{rec.explanation}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Adaptive Disclaimer Note */}
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex gap-3 items-start">
        <AlertCircle className="w-4.5 h-4.5 text-indigo-400 shrink-0 mt-0.5" />
        <p className="text-[11px] text-white/50 leading-relaxed font-light">
          PrePG.AI never prescribes complete workflow overhauls. Discarding your current apps causes severe psychological stress and cognitive adaptation fatigue. These minor modifications are fully adapted to your existing tools.
        </p>
      </div>

      {/* Strategic Footer & Primary CTA */}
      <div id="plan-actions" className="flex flex-col items-center gap-4 mt-4">
        <button
          id="btn-start-mission"
          onClick={onNext}
          className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-white/90 active:scale-[0.98] transition-all duration-300 shadow-md group cursor-pointer"
        >
          <span>Start Today's Mission</span>
          <ArrowRight className="w-4 h-4 text-black transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase">
          {recommendations.length} items optimized for your profile
        </span>
      </div>

    </div>
  );
}
