import React, { useState, useEffect, useRef } from "react";
import { AssessmentAnswers, Question } from "../types.ts";
import Orb from "./Orb.tsx";
import { Send, ArrowLeft, MessageSquareDot, Check, HelpCircle } from "lucide-react";

interface AssessmentViewProps {
  onSubmit: (answers: AssessmentAnswers) => void;
  onBack: () => void;
}

const QUESTIONS: Question[] = [
  {
    id: "currentStage",
    text: "What is your current preparation stage?",
    subtext: "Let me understand your daily schedule constraints.",
    placeholder: "E.g., MBBS 2nd Year",
    options: ["MBBS 1st Year", "MBBS 2nd Year", "MBBS 3rd Year", "MBBS Final Year", "Intern", "Post-Intern", "Repeater / Dedicated Drop"],
  },
  {
    id: "targetRank",
    text: "What is your target rank in NEET PG?",
    subtext: "Be ambitious, yet realistic. Let's aim high.",
    placeholder: "E.g., Top 2000",
    options: ["Top 500", "Top 2000", "Top 5000", "Top 10000", "Just pass / Qualify"],
  },
  {
    id: "resources",
    text: "What primary study resources do you use?",
    subtext: "I will optimize your plan around these—never replace them.",
    placeholder: "E.g., Marrow",
    options: ["Marrow", "PrepLadder", "Bhatia / eGurukul", "Cerebellum Academy", "DAMS", "Self Study & Reference Books"],
  },
  {
    id: "studyHours",
    text: "How many study hours can you realistically commit daily?",
    subtext: "Consistency is more valuable than heavy, unsustainable hours.",
    placeholder: "E.g., 6h/day",
    options: ["4-6 hours/day", "6-8 hours/day", "8-10 hours/day", "10+ hours/day"],
  },
  {
    id: "gtFrequency",
    text: "How frequently do you take Grand Tests (GTs)?",
    subtext: "Testing frequency calibrates your pacing metrics.",
    placeholder: "E.g., Bi-weekly",
    options: ["Weekly", "Bi-weekly", "Monthly", "Never / Scared of GTs"],
  },
  {
    id: "revisionStrategy",
    text: "Describe your current revision strategy.",
    subtext: "How do you ensure information moves from short-term to long-term memory?",
    placeholder: "E.g., Subject-wise revision",
    options: ["Subject-wise cycles", "Spaced repetition (Anki/Flashcards)", "Active recall on weekends", "No planned revision / Ad-hoc"],
  },
  {
    id: "weakSubjects",
    text: "Which subjects do you struggle with the most?",
    subtext: "Your core weak spots or highly volatile targets.",
    placeholder: "E.g., Medicine, Pharmacology",
    options: ["Medicine", "Surgery", "Pharmacology", "Anatomy", "Pathology", "OBG", "Biochemistry", "Paediatrics"],
  },
  {
    id: "strongSubjects",
    text: "Which subjects are your absolute strongholds?",
    subtext: "Areas where your conceptual framework is robust.",
    placeholder: "E.g., Pathology, Microbiology",
    options: ["Pathology", "Microbiology", "Anatomy", "Physiology", "ENT", "Ophthalmology", "Forensic Medicine", "PSM"],
  },
  {
    id: "challenges",
    text: "What is your single biggest challenge right now?",
    subtext: "Be honest. Is it volatile details, mock anxiety, or time management?",
    placeholder: "E.g., Volatile details retention",
    options: ["Retaining volatile facts", "Mock test anxiety", "Time management in exam", "Lack of consistency", "Procrastination"],
  },
];

export default function AssessmentView({ onSubmit, onBack }: AssessmentViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<AssessmentAnswers>>({});
  const [customText, setCustomText] = useState("");
  const [chatHistory, setChatHistory] = useState<{ sender: "ai" | "user"; text: string; qId?: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Initialize first question
  useEffect(() => {
    setIsTyping(true);
    const timer = setTimeout(() => {
      setChatHistory([
        {
          sender: "ai",
          text: `Hey! I'm your PrePG.AI companion. I am here to understand and optimize your current preparation strategy, not replace it. Let's start with a few rapid strategic questions.`,
        },
        {
          sender: "ai",
          text: QUESTIONS[0].text,
          qId: QUESTIONS[0].id,
        },
      ]);
      setIsTyping(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  const handleSelectAnswer = (selectedValue: string) => {
    const qId = currentQuestion.id;
    const updatedAnswers = { ...answers, [qId]: selectedValue };
    setAnswers(updatedAnswers);

    // Add user message to history
    setChatHistory((prev) => [...prev, { sender: "user", text: selectedValue, qId }]);

    // Move to next or submit
    if (currentIndex < QUESTIONS.length - 1) {
      setIsTyping(true);
      const nextIndex = currentIndex + 1;
      const nextQuestion = QUESTIONS[nextIndex];

      setTimeout(() => {
        setChatHistory((prev) => [
          ...prev,
          {
            sender: "ai",
            text: `${nextQuestion.text} (${nextQuestion.subtext})`,
            qId: nextQuestion.id,
          },
        ]);
        setCurrentIndex(nextIndex);
        setIsTyping(false);
      }, 700);
    } else {
      // Completed all questions! Submit
      onSubmit(updatedAnswers as AssessmentAnswers);
    }
    setCustomText("");
  };

  const handleSendCustomText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    handleSelectAnswer(customText.trim());
  };

  const handleEditQuestion = (indexToEdit: number) => {
    // Allows user to edit a previously answered question!
    setCurrentIndex(indexToEdit);
    // Rewind answers and history to that index
    const qIdToEdit = QUESTIONS[indexToEdit].id;
    const cleanAnswers = { ...answers };
    
    // Remove subsequent answers
    for (let i = indexToEdit; i < QUESTIONS.length; i++) {
      delete cleanAnswers[QUESTIONS[i].id];
    }
    setAnswers(cleanAnswers);

    // Keep chat history only up to when that question was asked
    const qIndexInChat = chatHistory.findIndex((h) => h.qId === qIdToEdit);
    if (qIndexInChat !== -1) {
      setChatHistory(chatHistory.slice(0, qIndexInChat + 1));
    }
  };

  const progressPercentage = Math.round((currentIndex / QUESTIONS.length) * 100);

  return (
    <div id="assessment-container" className="flex flex-col min-h-[85vh] text-zinc-100 max-w-xl mx-auto w-full px-4 py-6 justify-between animate-fade-in">
      
      {/* Top Navigation HUD */}
      <div className="space-y-4">
        <div id="assessment-header" className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-mono text-white/50 hover:text-white px-3 py-1.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-indigo-400" />
            <span>BACK</span>
          </button>

          <div className="flex items-center gap-1.5 font-mono text-[10px] text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded-xl border border-indigo-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
            <span className="font-bold">STRATEGY DIAGNOSTIC</span>
          </div>
        </div>

        {/* Custom Step indicator */}
        <div className="flex items-center justify-between text-xs font-mono text-white/40 px-1">
          <span>COGNITIVE PROFILE ASSIMILATION</span>
          <span className="text-indigo-400 font-bold">Step {currentIndex + 1} of {QUESTIONS.length}</span>
        </div>

        {/* Custom Premium progress bar */}
        <div id="progress-container" className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            id="progress-bar-fill"
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${Math.max(5, progressPercentage)}%` }}
          />
        </div>
      </div>

      {/* Main Diagnostic Interactive Card */}
      <div id="diagnostic-main-card" className="my-auto py-8 space-y-8">
        
        {/* Question Prompt with elegant display layout */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[9px] text-white/50 font-mono uppercase tracking-wider">
            <span>PARAMETER {currentIndex + 1}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-white leading-tight">
            {currentQuestion?.text}
          </h2>
          <p className="text-white/50 text-xs md:text-sm font-light leading-relaxed">
            {currentQuestion?.subtext}
          </p>
        </div>

        {/* Immersive Options Grid */}
        {currentQuestion?.options && (
          <div id="options-grid" className="grid grid-cols-1 gap-2.5 animate-fade-in">
            {currentQuestion.options.map((option, oIdx) => {
              const isSelected = answers[currentQuestion.id] === option;
              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelectAnswer(option)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 group relative overflow-hidden ${
                    isSelected
                      ? "bg-indigo-600/15 border-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                      : "bg-white/[0.02] border-white/10 text-white/80 hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3 relative z-10">
                    {/* Index marker */}
                    <span className={`w-6 h-6 rounded-lg text-[10px] font-mono font-bold flex items-center justify-center border transition-colors ${
                      isSelected
                        ? "bg-indigo-500 border-indigo-400 text-white"
                        : "bg-white/5 border-white/10 text-white/40 group-hover:border-white/20"
                    }`}>
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="text-sm font-medium tracking-wide">{option}</span>
                  </div>

                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                    isSelected
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-400 scale-110"
                      : "border-white/10 group-hover:border-white/30 text-transparent"
                  }`}>
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>

                  {/* Soft background light hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </button>
              );
            })}
          </div>
        )}

        {/* Custom Input Field (seamlessly blended bar) */}
        <div className="space-y-2">
          <span className="text-[10px] text-white/30 font-mono uppercase tracking-wider block px-1">Or write custom response</span>
          <form id="chat-input-form" onSubmit={handleSendCustomText} className="flex gap-2">
            <input
              id="chat-input-field"
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder={currentQuestion?.placeholder || "Type specific details..."}
              className="flex-1 px-4 py-3 rounded-2xl bg-white/[0.02] border border-white/10 focus:border-indigo-500/40 focus:bg-white/[0.04] text-sm text-white placeholder-white/25 focus:outline-none transition-all duration-300"
            />
            <button
              id="btn-chat-send"
              type="submit"
              disabled={!customText.trim()}
              className={`p-3 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                customText.trim()
                  ? "bg-white text-black hover:bg-white/90 active:scale-[0.96] cursor-pointer shadow-md"
                  : "bg-white/5 border border-white/10 text-white/20 cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Real-time Assimilated Strategy Board Footer */}
      <div className="border-t border-white/5 pt-4">
        <span className="text-[9px] text-white/30 font-mono uppercase tracking-wider block mb-2 px-1">CALIBRATED FACTORS STATE</span>
        <div className="flex flex-wrap gap-1.5">
          {QUESTIONS.map((q, idx) => {
            const answeredVal = answers[q.id];
            if (!answeredVal) return null;
            return (
              <button
                key={q.id}
                onClick={() => handleEditQuestion(idx)}
                className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 hover:border-indigo-500/30 text-[10px] text-indigo-300 font-mono transition-all flex items-center gap-1 cursor-pointer"
                title="Click to edit parameter"
              >
                <span className="text-white/40">{q.id}:</span>
                <span className="font-semibold text-white/80 max-w-[100px] truncate">{answeredVal}</span>
              </button>
            );
          })}
          {Object.keys(answers).length === 0 && (
            <span className="text-[10px] text-white/20 font-mono italic px-1">Waiting for initial parameters...</span>
          )}
        </div>
      </div>
    </div>
  );
}
