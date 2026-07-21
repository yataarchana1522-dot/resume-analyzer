import { CheckCircle2, AlertTriangle, XCircle, Award } from "lucide-react";

interface RecommendationCardProps {
  recommendation: string;
}

export default function RecommendationCard({ recommendation }: RecommendationCardProps) {
  // Simple heuristic to determine color theme from recommendation text
  const getTheme = (text: string) => {
    const lower = text.toLowerCase();
    
    if (
      lower.includes("strongly recommend") || 
      lower.includes("strong recommend") || 
      lower.includes("excellent fit")
    ) {
      return {
        bg: "bg-emerald-50 border-emerald-200",
        iconBg: "bg-emerald-500",
        icon: CheckCircle2,
        title: "Strongly Recommended Profile",
        textStyle: "text-emerald-900",
        accentText: "text-emerald-600",
        badge: "Strong Recommendation"
      };
    }
    
    if (
      lower.includes("not recommend") || 
      lower.includes("do not proceed") || 
      lower.includes("unsuitable") || 
      lower.includes("rejection")
    ) {
      return {
        bg: "bg-red-50 border-red-200",
        iconBg: "bg-red-500",
        icon: XCircle,
        title: "Critical Misalignment / Red Flags",
        textStyle: "text-red-900",
        accentText: "text-red-600",
        badge: "Do Not Proceed"
      };
    }

    // Default: Neutral or "Consider with improvements"
    return {
      bg: "bg-amber-50 border-amber-200",
      iconBg: "bg-amber-500",
      icon: AlertTriangle,
      title: "Consider with Improvement Alignment",
      textStyle: "text-amber-900",
      accentText: "text-amber-700",
      badge: "Consider/Align"
    };
  };

  const { bg, iconBg, icon: Icon, title, textStyle, accentText, badge } = getTheme(recommendation);

  return (
    <div className={`border rounded-2xl p-6 ${bg} shadow-sm text-left flex flex-col md:flex-row gap-5 items-start`} id="recommendation-card">
      <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-white ${iconBg} shadow-sm shadow-black/5`}>
        <Icon size={20} className="stroke-[2.5px]" />
      </div>
      
      <div className="flex-1 flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-display text-base font-bold text-gray-900 tracking-tight">{title}</h4>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border ${bg.replace("50", "100")} ${accentText}`}>
            {badge}
          </span>
        </div>
        <p className={`text-sm leading-relaxed ${textStyle} font-medium`}>
          {recommendation || "No final recommendation was provided by the AI analyst."}
        </p>
      </div>
    </div>
  );
}
