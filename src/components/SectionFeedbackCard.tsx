import { useState } from "react";
import { Layers, Sparkles, FileText, LayoutList, Trophy, Briefcase, GraduationCap } from "lucide-react";
import { SectionFeedback } from "../types.ts";

interface SectionFeedbackCardProps {
  feedback: SectionFeedback;
}

type FeedbackTab = "summary" | "skills" | "projects" | "experience" | "education";

interface TabMeta {
  id: FeedbackTab;
  label: string;
  icon: any;
}

const TABS: TabMeta[] = [
  { id: "summary", label: "Objective/Summary", icon: FileText },
  { id: "skills", label: "Skills Inventory", icon: LayoutList },
  { id: "projects", label: "Projects & Impact", icon: Trophy },
  { id: "experience", label: "Work Experience", icon: Briefcase },
  { id: "education", label: "Education & Certs", icon: GraduationCap },
];

export default function SectionFeedbackCard({ feedback }: SectionFeedbackCardProps) {
  const [activeTab, setActiveTab] = useState<FeedbackTab>("summary");

  const getSectionFeedbackText = (tabId: FeedbackTab): string => {
    switch (tabId) {
      case "summary": return feedback.summary;
      case "skills": return feedback.skills;
      case "projects": return feedback.projects;
      case "experience": return feedback.experience;
      case "education": return feedback.education;
    }
  };

  const ActiveIcon = TABS.find((t) => t.id === activeTab)?.icon || FileText;

  return (
    <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm glow-card text-left" id="section-feedback-card">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
          <Layers size={16} />
        </div>
        <h4 className="font-display text-base font-bold text-gray-800 tracking-tight">Resume Section Analysis</h4>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tab triggers */}
        <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-100 pr-0 lg:pr-4 flex-shrink-0" id="section-feedback-tabs">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition whitespace-nowrap lg:w-full text-left outline-none ${
                  isActive
                    ? "bg-pink-500 text-white shadow-sm shadow-pink-500/10"
                    : "bg-white hover:bg-gray-50 text-gray-500 border border-gray-150 lg:border-0"
                }`}
              >
                <Icon size={14} className={isActive ? "text-white" : "text-gray-400"} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content panel */}
        <div className="flex-1 py-1" id="section-feedback-content">
          <div className="flex items-center gap-2 mb-3.5 text-pink-600 font-bold text-xs uppercase tracking-wider">
            <Sparkles size={13} className="animate-pulse" />
            ATS Recommendations for {TABS.find((t) => t.id === activeTab)?.label}
          </div>
          
          <div className="flex gap-4 items-start p-4 bg-gray-50/50 border border-gray-100 rounded-xl min-h-[140px]">
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white border border-gray-150 text-pink-500 shadow-sm mt-0.5">
              <ActiveIcon size={16} />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
              {getSectionFeedbackText(activeTab) || "No specific feedback available for this section."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
