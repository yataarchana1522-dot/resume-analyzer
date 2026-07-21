import { ThumbsUp, ThumbsDown, Star, AlertTriangle } from "lucide-react";

interface StrengthsWeaknessesCardProps {
  strengths: string[];
  weaknesses: string[];
}

export default function StrengthsWeaknessesCard({ strengths, weaknesses }: StrengthsWeaknessesCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="strengths-weaknesses-container">
      {/* Strengths Card */}
      <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm glow-card text-left flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <ThumbsUp size={16} />
            </div>
            <h4 className="font-display text-base font-bold text-gray-800 tracking-tight">Key Strengths & Assets</h4>
          </div>

          {strengths.length > 0 ? (
            <ul className="flex flex-col gap-3 mt-1">
              {strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-600 leading-relaxed">
                  <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Star size={10} className="fill-emerald-700" />
                  </span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-gray-400 italic">No specific highlights extracted.</p>
          )}
        </div>
      </div>

      {/* Weaknesses Card */}
      <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm glow-card text-left flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500">
              <ThumbsDown size={16} />
            </div>
            <h4 className="font-display text-base font-bold text-gray-800 tracking-tight">Vulnerabilities & Hard Spots</h4>
          </div>

          {weaknesses.length > 0 ? (
            <ul className="flex flex-col gap-3 mt-1">
              {weaknesses.map((weak, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-600 leading-relaxed">
                  <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                    <AlertTriangle size={10} className="fill-red-600 text-white" />
                  </span>
                  <span>{weak}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-emerald-600 font-medium italic">No structural weaknesses or red flags identified. Great work!</p>
          )}
        </div>
      </div>
    </div>
  );
}
