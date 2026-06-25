import React, { useEffect, useState } from "react";

interface OrbProps {
  intensity?: "idle" | "conversing" | "analyzing" | "ready";
  size?: "sm" | "md" | "lg" | "xl";
}

export default function Orb({ intensity = "idle", size = "md" }: OrbProps) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let animationId: number;
    const animate = () => {
      setRotation((prev) => (prev + 0.4) % 360);
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-36 h-36",
    lg: "w-48 h-48",
    xl: "w-64 h-64",
  };

  const glowColors = {
    idle: "from-indigo-600/40 via-indigo-500/30 to-emerald-500/10",
    conversing: "from-indigo-500/50 via-emerald-400/40 to-slate-900/20",
    analyzing: "from-indigo-400/60 via-emerald-500/50 to-indigo-600/30",
    ready: "from-emerald-400/50 via-emerald-500/40 to-indigo-600/20",
  };

  const pulseSpeeds = {
    idle: "animate-[pulse_4s_infinite_ease-in-out]",
    conversing: "animate-[pulse_2s_infinite_ease-in-out]",
    analyzing: "animate-[spin_6s_linear_infinite_reverse] scale-105",
    ready: "animate-[pulse_5s_infinite_ease-in-out]",
  };

  return (
    <div id="ai-orb-container" className="relative flex items-center justify-center">
      {/* Outer blurred background glow */}
      <div
        id="orb-ambient-glow"
        className={`absolute rounded-full filter blur-3xl transition-all duration-1000 ${
          size === "xl" ? "w-80 h-80" : "w-56 h-56"
        } bg-gradient-to-tr ${glowColors[intensity]} opacity-70`}
      />

      {/* Primary Orb Body */}
      <div
        id="orb-body"
        className={`relative rounded-full glass-panel flex items-center justify-center overflow-hidden transition-all duration-500 shadow-[0_0_50px_rgba(139,92,246,0.15)] ${
          sizeClasses[size]
        } ${pulseSpeeds[intensity]}`}
        style={{
          transform: `rotate(${rotation}deg)`,
        }}
      >
        {/* Core animated gradient mesh */}
        <div
          className={`absolute inset-1 rounded-full bg-gradient-to-tr ${glowColors[intensity]} opacity-90 filter blur-[2px] transition-all duration-500`}
        />

        {/* Dynamic Inner core ring */}
        <div className="absolute inset-4 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center">
          <div
            className={`w-1/2 h-1/2 rounded-full bg-white/5 filter blur-[4px] border border-white/20 transition-all duration-700 ${
              intensity === "analyzing" ? "scale-125 bg-cyan-400/20" : ""
            }`}
          />
        </div>

        {/* Dynamic high-tech overlay details */}
        <div className="absolute inset-0 opacity-40 mix-blend-overlay">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#orbGrad)"
              strokeWidth="0.5"
              strokeDasharray="4 8"
            />
            <defs>
              <linearGradient id="orbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#000" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Floating Orbital Dust (only for ready or analyzing state) */}
      {(intensity === "analyzing" || intensity === "conversing") && (
        <div id="orb-particles" className="absolute w-full h-full pointer-events-none animate-spin" style={{ animationDuration: "12s" }}>
          <div className="absolute top-2 left-1/2 w-1.5 h-1.5 bg-indigo-400 rounded-full blur-[1px]" />
          <div className="absolute bottom-4 left-1/3 w-1 h-1 bg-emerald-400 rounded-full" />
          <div className="absolute top-1/3 right-4 w-2 h-2 bg-indigo-300 rounded-full blur-[1px] opacity-80" />
        </div>
      )}
    </div>
  );
}
