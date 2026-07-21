import { FileSpreadsheet, PlusCircle, CheckCircle } from "lucide-react";

interface KeywordAnalysisProps {
  present: string[];
  missing: string[];
}

export default function KeywordAnalysis({ present, missing }: KeywordAnalysisProps) {
  return (
    <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm glow-card text-left" id="keyword-analysis-card">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
          <FileSpreadsheet size={16} />
        </div>
        <h4 className="font-display text-base font-bold text-gray-800 tracking-tight">ATS Keyword Optimization</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Keywords Present */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
            <CheckCircle size={13} className="text-emerald-500" />
            Keywords Identified ({present.length})
          </span>
          {present.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {present.map((kw, i) => (
                <span 
                  key={i} 
                  className="rounded-lg bg-gray-50 border border-gray-200/60 px-2 py-0.5 text-xs font-mono font-medium text-gray-700 shadow-sm"
                >
                  {kw}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400 italic mt-1">No major target keywords identified in the resume text.</p>
          )}
        </div>

        {/* Keywords Missing */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
            <PlusCircle size={13} className="text-pink-500" />
            Omitted ATS Keywords ({missing.length})
          </span>
          {missing.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {missing.map((kw, i) => (
                <span 
                  key={i} 
                  className="rounded-lg bg-pink-50 border border-pink-100 px-2 py-0.5 text-xs font-mono font-semibold text-pink-600 shadow-sm"
                >
                  +{kw}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-emerald-600 font-semibold italic mt-1">
              Excellent keyword alignment! All crucial job description keywords are present.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
