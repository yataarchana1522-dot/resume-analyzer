import { Lightbulb, Wrench, ArrowRight } from "lucide-react";

interface SuggestionsCardProps {
  suggestions: string[];
}

export default function SuggestionsCard({ suggestions }: SuggestionsCardProps) {
  return (
    <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm glow-card text-left" id="suggestions-card">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
          <Lightbulb size={16} />
        </div>
        <h4 className="font-display text-base font-bold text-gray-800 tracking-tight">Step-by-Step Improvement Guidance</h4>
      </div>

      {suggestions.length > 0 ? (
        <div className="flex flex-col gap-3.5 mt-2">
          {suggestions.map((sug, idx) => (
            <div 
              key={idx} 
              className="flex items-start gap-3 p-3.5 bg-pink-50/20 border border-pink-100/20 rounded-xl hover:bg-pink-50/40 transition duration-150"
            >
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-pink-500 text-white font-mono text-[10px] font-bold shadow-sm shadow-pink-500/10">
                {idx + 1}
              </span>
              <div className="flex flex-col gap-1 text-sm text-gray-700 leading-relaxed">
                <span className="font-semibold text-gray-800 flex items-center gap-1">
                  Actionable Advice
                  <ArrowRight size={12} className="text-pink-400" />
                </span>
                <span>{sug}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-emerald-600 italic">No further changes suggested! Your resume is fully optimized.</p>
      )}
    </div>
  );
}
