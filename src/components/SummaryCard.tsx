import { FileText, Quote } from "lucide-react";

interface SummaryCardProps {
  summary: string;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm glow-card text-left" id="summary-card">
      <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
          <FileText size={16} />
        </div>
        <h4 className="font-display text-base font-bold text-gray-800 tracking-tight">Professional Executive Summary</h4>
      </div>
      
      <div className="relative">
        <Quote size={40} className="absolute -top-3 -left-3 text-pink-500/5 pointer-events-none" />
        <p className="text-sm text-gray-600 leading-relaxed pl-1">
          {summary || "No executive summary was generated for this analysis."}
        </p>
      </div>
    </div>
  );
}
