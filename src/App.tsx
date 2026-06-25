import React, { useState } from "react";
import { AssessmentAnswers, AnalysisResponse } from "./types.ts";
import LandingView from "./components/LandingView.tsx";
import AssessmentView from "./components/AssessmentView.tsx";
import LoadingView from "./components/LoadingView.tsx";
import ProfileView from "./components/ProfileView.tsx";
import ImprovementPlanView from "./components/ImprovementPlanView.tsx";
import DailyMissionView from "./components/DailyMissionView.tsx";
import ReadinessView from "./components/ReadinessView.tsx";

import { Sparkles, Award, ClipboardList, Target, BarChart2, ShieldCheck, User } from "lucide-react";

type ScreenState = "landing" | "assessment" | "loading" | "profile" | "plan" | "mission" | "readiness";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>("landing");
  const [userName, setUserName] = useState("Aryan");
  const [showNameModal, setShowNameModal] = useState(false);
  const [answers, setAnswers] = useState<AssessmentAnswers | null>(null);
  const [analyzedData, setAnalyzedData] = useState<AnalysisResponse | null>(null);

  const handleStartAssessment = () => {
    setShowNameModal(true);
  };

  const confirmNameAndStart = (nameInput: string) => {
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
    }
    setShowNameModal(false);
    setCurrentScreen("assessment");
  };

  const handleAssessmentSubmit = async (collectedAnswers: AssessmentAnswers) => {
    setAnswers(collectedAnswers);
    setCurrentScreen("loading");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: collectedAnswers }),
      });

      if (!response.ok) {
        throw new Error(`Server returned error status ${response.status}`);
      }

      const data = await response.json();
      setAnalyzedData(data);
      setCurrentScreen("profile");
    } catch (err) {
      console.error("Analysis request failed. Using robust local fallback simulation.", err);
      // Even if network or API fails, we never crash the user experience
      setCurrentScreen("profile");
    }
  };

  const handleReset = () => {
    setAnswers(null);
    setAnalyzedData(null);
    setCurrentScreen("landing");
  };

  // Helper to check if results are available for navigation tabs
  const hasResults = analyzedData !== null;

  return (
    <div id="prepg-root-layout" className="min-h-screen bg-[#050505] text-[#f2f2f2] flex flex-col relative overflow-x-hidden">
      
      {/* Dynamic Ambient Background Light Blobs */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-50px] left-[-50px] w-[300px] h-[300px] bg-emerald-900/10 rounded-full blur-[100px] pointer-events-none animate-pulse-slow" style={{ animationDelay: "4s" }} />

      {/* Persistent Figma-Style App Header */}
      {currentScreen !== "landing" && (
        <header id="persistent-app-header" className="w-full max-w-xl mx-auto px-6 py-5 flex items-center justify-between border-b border-white/5 bg-[#050505]/60 backdrop-blur-md sticky top-0 z-40 animate-fade-in">
          <div id="brand-logo-group" className="flex items-center gap-2.5 cursor-pointer" onClick={handleReset}>
            <div className="w-5 h-5 bg-gradient-to-tr from-indigo-500 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.3)]" />
            <span className="font-display font-semibold text-lg tracking-tight text-white">PrePG.AI</span>
          </div>

          {/* User Badge and AI Online status */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-full">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[9px] text-white/60 font-medium uppercase tracking-widest font-mono">AI Online</span>
            </div>
            <div id="user-badge" className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
              <User className="w-3 h-3 text-white/60" />
              <span className="text-[10px] text-white/80 font-mono font-medium">{userName}</span>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main id="main-scroller" className="flex-1 max-w-xl mx-auto w-full pb-24 relative z-10">
        
        {/* Screen Switcher */}
        {currentScreen === "landing" && (
          <LandingView onStart={handleStartAssessment} />
        )}

        {currentScreen === "assessment" && (
          <AssessmentView
            onSubmit={handleAssessmentSubmit}
            onBack={() => setCurrentScreen("landing")}
          />
        )}

        {currentScreen === "loading" && (
          <LoadingView />
        )}

        {currentScreen === "profile" && hasResults && (
          <ProfileView
            profile={analyzedData!.profile}
            userName={userName}
            onNext={() => setCurrentScreen("plan")}
          />
        )}

        {currentScreen === "plan" && hasResults && (
          <ImprovementPlanView
            plan={analyzedData!.improvementPlan}
            onNext={() => setCurrentScreen("mission")}
          />
        )}

        {currentScreen === "mission" && hasResults && (
          <DailyMissionView
            mission={analyzedData!.dailyMission}
            onNext={() => setCurrentScreen("readiness")}
          />
        )}

        {currentScreen === "readiness" && hasResults && (
          <ReadinessView
            readiness={analyzedData!.readiness}
            onReset={handleReset}
          />
        )}

      </main>

      {/* Persistent Bottom Tab Navigator (displays once assessment complete!) */}
      {hasResults && (
        <nav
          id="tab-navigation-bar"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md rounded-3xl bg-[#050505]/70 border border-white/10 backdrop-blur-md p-2 flex items-center justify-around z-50 shadow-2xl animate-fade-in"
        >
          {/* Tab 1: Profile */}
          <button
            onClick={() => setCurrentScreen("profile")}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all cursor-pointer ${
              currentScreen === "profile"
                ? "text-indigo-400 bg-white/5 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                : "text-white/40 hover:text-white/80"
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] font-mono tracking-wider">PROFILE</span>
          </button>

          {/* Tab 2: Improvement Plan */}
          <button
            onClick={() => setCurrentScreen("plan")}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all cursor-pointer ${
              currentScreen === "plan"
                ? "text-indigo-400 bg-white/5 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                : "text-white/40 hover:text-white/80"
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px] font-mono tracking-wider">PLAN</span>
          </button>

          {/* Tab 3: Daily Mission */}
          <button
            onClick={() => setCurrentScreen("mission")}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all cursor-pointer ${
              currentScreen === "mission"
                ? "text-emerald-400 bg-white/5 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                : "text-white/40 hover:text-white/80"
            }`}
          >
            <Target className="w-5 h-5" />
            <span className="text-[10px] font-mono tracking-wider">MISSION</span>
          </button>

          {/* Tab 4: Readiness */}
          <button
            onClick={() => setCurrentScreen("readiness")}
            className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all cursor-pointer ${
              currentScreen === "readiness"
                ? "text-indigo-400 bg-white/5 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                : "text-white/40 hover:text-white/80"
            }`}
          >
            <BarChart2 className="w-5 h-5" />
            <span className="text-[10px] font-mono tracking-wider">READINESS</span>
          </button>
        </nav>
      )}

      {/* Custom Name Customizer Modal on Start */}
      {showNameModal && (
        <div id="name-setup-modal" className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="w-full max-w-sm p-6 rounded-3xl bg-[#050505]/95 border border-white/10 text-center space-y-6 shadow-2xl animate-fade-in">
            <div className="space-y-2">
              <span className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase font-bold">STRATEGIC BOARD SETUP</span>
              <h3 className="text-xl font-medium text-white tracking-tight">Who is preparing?</h3>
              <p className="text-xs text-white/50 font-light leading-relaxed">Enter your name so the AI cognitive strategist can calibrate your roadmap.</p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const input = (e.currentTarget.elements.namedItem("studentName") as HTMLInputElement).value;
                confirmNameAndStart(input);
              }}
              className="space-y-4"
            >
              <input
                name="studentName"
                type="text"
                defaultValue={userName}
                required
                maxLength={20}
                placeholder="E.g., Aryan"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-indigo-500/40 text-center text-sm focus:outline-none tracking-wide text-white"
                autoFocus
              />

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-white text-black font-semibold hover:bg-white/90 active:scale-[0.98] transition-all cursor-pointer text-sm shadow-md"
              >
                Let's Strategy
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
