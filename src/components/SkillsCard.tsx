import { Check, Plus, ShieldCheck, ShieldAlert } from "lucide-react";

interface SkillsCardProps {
  matchedSkills: string[];
  missingSkills: string[];
}

export default function SkillsCard({ matchedSkills, missingSkills }: SkillsCardProps) {
  return (
    <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm glow-card text-left" id="skills-match-card">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
          <ShieldCheck size={16} />
        </div>
        <h4 className="font-display text-base font-bold text-gray-800 tracking-tight">Skills Inventory Check</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matched Skills */}
        <div className="flex flex-col gap-3 p-4 rounded-xl bg-emerald-50/20 border border-emerald-100/30">
          <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-xs uppercase tracking-wider">
            <Check size={14} className="text-emerald-500 stroke-[2.5px]" />
            Matched Skills ({matchedSkills.length})
          </div>
          {matchedSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2 mt-2">
              {matchedSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 shadow-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400 italic mt-1">No matching target skills detected in the resume text.</p>
          )}
        </div>

        {/* Missing Skills */}
        <div className="flex flex-col gap-3 p-4 rounded-xl bg-pink-50/20 border border-pink-100/30">
          <div className="flex items-center gap-1.5 text-pink-800 font-bold text-xs uppercase tracking-wider">
            <ShieldAlert size={14} className="text-pink-500 stroke-[2.5px]" />
            Missing/Omitted Skills ({missingSkills.length})
          </div>
          {missingSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2 mt-2">
              {missingSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 rounded-lg bg-pink-50 border border-pink-100 px-2.5 py-1 text-xs font-semibold text-pink-700 shadow-sm"
                >
                  <Plus size={12} className="text-pink-500 stroke-[2.5px]" />
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-emerald-600 font-medium italic mt-1 flex items-center gap-1">
              🎉 Outstanding! You possess all crucial skills specified in the job description.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
