import { motion } from "motion/react";

interface ProgressCircleProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  title: string;
  subtitle?: string;
}

export default function ProgressCircle({
  score,
  size = 140,
  strokeWidth = 10,
  title,
  subtitle,
}: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  // Color threshold selection
  const getColor = (val: number) => {
    if (val >= 90) return { stroke: "#22C55E", bg: "#DCFCE7", text: "text-emerald-600", glow: "score-glow-green" };
    if (val >= 70) return { stroke: "#F59E0B", bg: "#FEF3C7", text: "text-amber-600", glow: "score-glow-orange" };
    return { stroke: "#EF4444", bg: "#FEE2E2", text: "text-red-600", glow: "score-glow-red" };
  };

  const { stroke, bg, text, glow } = getColor(score);

  return (
    <div className="flex flex-col items-center p-5 bg-white border border-gray-100 rounded-2xl shadow-sm glow-card" id={`progress-circle-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <span className="font-display text-sm font-bold text-gray-800 tracking-tight">{title}</span>
      {subtitle && <span className="text-[10px] text-gray-400 mt-0.5">{subtitle}</span>}

      <div className="relative mt-5 mb-2" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90 w-full h-full">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="text-gray-100"
            strokeWidth={strokeWidth - 2}
            stroke="currentColor"
            fill="transparent"
          />
          {/* Progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={stroke}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
            className={glow}
          />
        </svg>

        {/* Center score label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className={`font-display text-3xl font-extrabold tracking-tighter ${text}`}
          >
            {score}
          </motion.span>
          <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase -mt-1">percent</span>
        </div>
      </div>

      {/* Dynamic status pill */}
      <div className="mt-2">
        <span 
          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
            score >= 90
              ? "bg-emerald-50 border-emerald-100 text-emerald-700"
              : score >= 70
              ? "bg-amber-50 border-amber-100 text-amber-700"
              : "bg-red-50 border-red-100 text-red-700"
          }`}
        >
          {score >= 90 ? "Excellent Match" : score >= 70 ? "Needs Alignment" : "Critical Warning"}
        </span>
      </div>
    </div>
  );
}
