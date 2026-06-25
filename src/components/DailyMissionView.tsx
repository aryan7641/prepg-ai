import React, { useState } from "react";
import { DailyMission, MissionTask } from "../types.ts";
import { Check, Compass, Play, Circle, Trophy, ListTodo, Star } from "lucide-react";

interface DailyMissionViewProps {
  mission: DailyMission;
  onNext: () => void;
}

export default function DailyMissionView({ mission, onNext }: DailyMissionViewProps) {
  const [tasks, setTasks] = useState<MissionTask[]>(
    mission.tasks.map((t, idx) => ({ ...t, id: t.id || `task-${idx}` }))
  );

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    );
  };

  const completedCount = tasks.filter((t) => t.done).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // SVG parameters for the dynamic circle ring
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div id="daily-mission-container" className="flex flex-col gap-8 text-zinc-100 max-w-xl mx-auto w-full px-4 py-4 animate-fade-in">
      
      {/* Dynamic Title Headers */}
      <div id="mission-heading" className="text-center space-y-2">
        <p className="text-xs text-white/50 font-mono tracking-wider">TODAY'S WORKFLOW</p>
        <h2 className="text-3xl font-medium font-display tracking-tight text-white">Today's Mission</h2>
        <div className="px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 inline-flex items-center gap-1.5 text-xs text-indigo-400 font-medium">
          <Star className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span>{mission.theme || "Conquer Cardiovascular Medicine."}</span>
        </div>
      </div>

      {/* Reactive Radial Progress Circle */}
      <div id="mission-progress-circle" className="flex justify-center my-4">
        <div className="relative w-40 h-40 flex items-center justify-center rounded-full bg-white/[0.03] backdrop-blur border border-white/10 shadow-inner">
          
          {/* Neon backlighting blur */}
          <div className="absolute inset-4 rounded-full bg-indigo-600/10 filter blur-xl animate-pulse" />

          <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 120 120">
            {/* Background Circle */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              className="stroke-zinc-800"
              strokeWidth="6"
              fill="transparent"
            />
            {/* Dynamic Progress Circle */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              className="stroke-indigo-500 transition-all duration-700 ease-out"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>

          {/* Centered Percentage Typography */}
          <div className="flex flex-col items-center justify-center z-10">
            <span className="text-3xl font-medium font-display text-white">{progressPercent}%</span>
            <span className="text-[9px] text-white/40 font-mono tracking-wider font-bold">COMPLETED</span>
          </div>
        </div>
      </div>

      {/* List of Today's Interactive Tasks */}
      <div id="tasks-list" className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono text-white/40 ml-1 font-bold">
          <ListTodo className="w-4 h-4 text-white/30" />
          <span>TODAY'S CHECKLIST (CLICK TO COMPLETE)</span>
        </div>

        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`w-full p-4 rounded-3xl border text-left flex items-center gap-4 transition-all duration-300 cursor-pointer ${
              task.done
                ? "bg-emerald-950/15 border-emerald-500/25 text-white/50 shadow-sm"
                : "bg-white/[0.03] border-white/10 text-white/80 hover:bg-white/[0.06] hover:border-white/20"
            }`}
          >
            {/* Custom Checkbox circle */}
            <div
              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                task.done
                  ? "bg-emerald-500 border-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                  : "border-zinc-700 hover:border-zinc-500"
              }`}
            >
              {task.done && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
            </div>

            <span className={`text-sm font-light leading-relaxed ${task.done ? "line-through opacity-50" : ""}`}>
              {task.text}
            </span>
          </button>
        ))}
      </div>

      {/* Primary CTA and Meta details */}
      <div id="mission-actions" className="flex flex-col items-center gap-4 mt-4">
        <button
          id="btn-dive-in"
          onClick={onNext}
          className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:bg-white/90 active:scale-[0.98] transition-all duration-300 shadow-md group cursor-pointer"
        >
          <Compass className="w-4.5 h-4.5 text-black animate-spin" style={{ animationDuration: "15s" }} />
          <span>Dive In</span>
        </button>

        <p className="text-[10px] text-zinc-500 font-mono tracking-wide text-center">
          {completedCount === totalCount
            ? "🌟 All tasks finished! You have conquered today's custom mission!"
            : `Completed ${completedCount} of ${totalCount} micro-objectives`}
        </p>
      </div>

    </div>
  );
}
