import React, { useEffect, useState } from "react";
import Orb from "./Orb.tsx";
import { Loader2 } from "lucide-react";

const PROGRESS_MESSAGES = [
  "Analyzing your NEET PG study habits...",
  "Calibrating active recall intervals...",
  "Synthesizing resource constraints and ecosystem overlap...",
  "Drafting personalized micro-adaptations...",
  "Structuring custom cardiovascular and clinical priorities...",
  "Generating preparation readiness index...",
];

export default function LoadingView() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % PROGRESS_MESSAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="loading-container" className="flex flex-col items-center justify-center min-h-[70vh] gap-10 px-6 text-center animate-fade-in">
      
      {/* Heavy Spinning Glowing Orb */}
      <div id="loading-orb-container" className="relative">
        <Orb intensity="analyzing" size="xl" />
        {/* Decorative spinning outline */}
        <div className="absolute inset-[-15px] rounded-full border border-dashed border-indigo-400/20 animate-[spin_20s_linear_infinite]" />
      </div>

      {/* Main progress details */}
      <div id="loading-status-block" className="space-y-4 max-w-sm">
        <h3 className="text-xl font-medium text-white tracking-tight flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
          <span>Analyzing your preparation...</span>
        </h3>
        
        {/* Dynamic sliding message text */}
        <p className="text-white/50 text-xs md:text-sm font-mono tracking-wide h-10 transition-all duration-500">
          {PROGRESS_MESSAGES[msgIndex]}
        </p>
      </div>

      <p className="text-[10px] text-zinc-500 font-mono tracking-wider max-w-xs leading-relaxed">
        Our elite strategist is computing structural variations in your current study style to build a high-performance blueprint.
      </p>
    </div>
  );
}
