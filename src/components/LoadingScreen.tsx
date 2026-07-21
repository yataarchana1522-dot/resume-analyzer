import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, CheckCircle2, Circle } from "lucide-react";
import { LoadingStep, LoadingStepMeta } from "../types.ts";

interface LoadingScreenProps {
  currentStep: LoadingStep;
}

const STEPS: LoadingStepMeta[] = [
  { id: "reading", label: "Reading Resume...", description: "Decoding uploaded resume file contents." },
  { id: "extracting", label: "Extracting Text...", description: "Converting files and parsing layout blocks." },
  { id: "analyzing", label: "Analyzing Resume...", description: "Structuring content with Gemini-3.5-Flash." },
  { id: "comparing", label: "Comparing Skills...", description: "Cross-referencing keywords with the job spec." },
  { id: "calculating", label: "Calculating ATS Score...", description: "Weighting match rates and keyword densities." },
  { id: "generating", label: "Generating Suggestions...", description: "Drafting bullet-point improvement advice." },
  { id: "preparing", label: "Preparing Dashboard...", description: "Assembling visual summary sections." },
];

export default function LoadingScreen({ currentStep }: LoadingScreenProps) {
  const [percentage, setPercentage] = useState(5);

  // Smoothly increment the percentage to keep user engaged
  useEffect(() => {
    let target = 5;
    switch (currentStep) {
      case "reading": target = 15; break;
      case "extracting": target = 30; break;
      case "analyzing": target = 50; break;
      case "comparing": target = 70; break;
      case "calculating": target = 85; break;
      case "generating": target = 95; break;
      case "preparing": target = 99; break;
      default: target = 5;
    }

    const interval = setInterval(() => {
      setPercentage((prev) => {
        if (prev < target) {
          const step = Math.max(1, Math.ceil((target - prev) / 8));
          return Math.min(target, prev + step);
        }
        return prev;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [currentStep]);

  // Determine index of current step to mark past steps as complete
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-[500px] w-full max-w-lg mx-auto py-12 px-6"
      id="loading-screen-container"
    >
      {/* Visual glowing spinner */}
      <div className="relative flex items-center justify-center mb-8">
        <div className="absolute h-20 w-20 rounded-full border-4 border-pink-100 animate-ping opacity-20" />
        <div className="relative h-20 w-20 rounded-full border-4 border-t-pink-500 border-r-pink-500 border-b-pink-100 border-l-pink-100 animate-spin flex items-center justify-center">
          <span className="font-display text-sm font-bold text-gray-800">{percentage}%</span>
        </div>
      </div>

      {/* Main title */}
      <h3 className="font-display text-xl font-bold text-gray-900 text-center">
        Analyzing Match Matrix
      </h3>
      <p className="text-xs text-gray-500 mt-1 text-center max-w-sm">
        Our ATS parser and Gemini-3.5 AI are evaluating your resume profile against the target position.
      </p>

      {/* Progress bar */}
      <div className="w-full bg-gray-100 h-1.5 rounded-full mt-6 overflow-hidden border border-gray-100/30">
        <div 
          className="bg-pink-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Checklist items */}
      <div className="w-full mt-8 flex flex-col gap-3.5 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        {STEPS.map((step, idx) => {
          const isDone = idx < currentIndex;
          const isActive = idx === currentIndex;

          return (
            <div 
              key={step.id} 
              className={`flex items-start gap-3 transition-opacity duration-200 ${
                isDone || isActive ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="mt-0.5 flex-shrink-0">
                {isDone ? (
                  <CheckCircle2 size={16} className="text-emerald-500 fill-emerald-50" />
                ) : isActive ? (
                  <Loader2 size={16} className="text-pink-500 animate-spin" />
                ) : (
                  <Circle size={16} className="text-gray-300" />
                )}
              </div>
              <div className="text-left">
                <p className={`text-xs font-bold leading-tight ${
                  isActive ? "text-pink-600" : isDone ? "text-gray-700" : "text-gray-400"
                }`}>
                  {step.label}
                </p>
                {isActive && (
                  <p className="text-[10px] text-gray-400 mt-0.5 font-medium leading-normal animate-pulse">
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
