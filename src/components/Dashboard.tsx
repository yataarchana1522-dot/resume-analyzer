import { motion } from "motion/react";
import ProgressCircle from "./ProgressCircle.tsx";
import SummaryCard from "./SummaryCard.tsx";
import RecommendationCard from "./RecommendationCard.tsx";
import SkillsCard from "./SkillsCard.tsx";
import StrengthsWeaknessesCard from "./StrengthsWeaknessesCard.tsx";
import KeywordAnalysis from "./KeywordAnalysis.tsx";
import SectionFeedbackCard from "./SectionFeedbackCard.tsx";
import SuggestionsCard from "./SuggestionsCard.tsx";
import { ResumeAnalysisResult } from "../types.ts";
import { Award, RefreshCw, FileCheck } from "lucide-react";

interface DashboardProps {
  data: ResumeAnalysisResult;
  onReset: () => void;
}

export default function Dashboard({ data, onReset }: DashboardProps) {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full flex flex-col gap-6 sm:gap-8 py-4 pb-12"
      id="dashboard-root-element"
    >
      {/* Upper header action strip */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-150 pb-5">
        <div className="text-left">
          <span className="text-[10px] font-bold text-pink-500 uppercase tracking-wider flex items-center gap-1">
            <Award size={12} /> Live Report Ready
          </span>
          <h2 className="font-display text-2xl font-black text-gray-900 tracking-tight mt-1">
            Match Profile Insights
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Detailed ATS scoring alignment breakdown, keyword discrepancies, and section improvements.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white px-5 py-2.5 text-xs font-bold shadow-md shadow-pink-500/10 transition active:scale-95 self-start sm:self-center"
          id="dashboard-re-run-button"
        >
          <RefreshCw size={14} />
          Analyze New Profile
        </button>
      </div>

      {/* Main bento grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scores sidebar */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <motion.div variants={itemVariants}>
            <ProgressCircle
              score={data.atsScore}
              title="ATS Alignment Score"
              subtitle="Semantic keyword and requirement fit"
              size={150}
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <ProgressCircle
              score={data.resumeScore}
              title="Resume Quality Index"
              subtitle="Impact density and structural score"
              size={150}
            />
          </motion.div>
        </div>

        {/* Executive summary & Recommendation block */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <motion.div variants={itemVariants} className="h-full flex flex-col gap-6">
            <RecommendationCard recommendation={data.recommendation} />
            <SummaryCard summary={data.summary} />
          </motion.div>
        </div>

      </div>

      {/* Skills inventory section */}
      <motion.div variants={itemVariants}>
        <SkillsCard matchedSkills={data.matchedSkills} missingSkills={data.missingSkills} />
      </motion.div>

      {/* Strengths and Weaknesses */}
      <motion.div variants={itemVariants}>
        <StrengthsWeaknessesCard strengths={data.strengths} weaknesses={data.weaknesses} />
      </motion.div>

      {/* Keyword Optimization list */}
      <motion.div variants={itemVariants}>
        <KeywordAnalysis present={data.keywordAnalysis.present} missing={data.keywordAnalysis.missing} />
      </motion.div>

      {/* Section-by-section breakdown feedback */}
      <motion.div variants={itemVariants}>
        <SectionFeedbackCard feedback={data.sectionFeedback} />
      </motion.div>

      {/* Suggestions checklist */}
      <motion.div variants={itemVariants}>
        <SuggestionsCard suggestions={data.suggestions} />
      </motion.div>

      {/* Final compliance success signpost */}
      <motion.div 
        variants={itemVariants}
        className="mt-4 p-5 rounded-2xl bg-white border border-gray-150 flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-500">
            <FileCheck size={20} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800">Ready to Apply?</p>
            <p className="text-[11px] text-gray-400 mt-0.5">Complete the suggested section edits first to maximize your screening potential.</p>
          </div>
        </div>
        <span className="text-[11px] font-bold text-gray-400 font-mono">SECURE TRANSFERS</span>
      </motion.div>
    </motion.div>
  );
}
