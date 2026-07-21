import { Sparkles, FileSearch, ArrowLeft } from "lucide-react";

interface NavbarProps {
  onReset?: () => void;
  showResetButton: boolean;
}

export default function Navbar({ onReset, showResetButton }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Brand */}
        <div 
          onClick={showResetButton ? onReset : undefined}
          className={`flex items-center gap-2.5 ${showResetButton ? "cursor-pointer" : ""}`}
          id="nav-logo-container"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500 text-white shadow-md shadow-pink-500/20">
            <FileSearch size={22} className="stroke-[2px]" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-gray-900 flex items-center gap-1.5">
              Resume Analyzer
              <span className="flex items-center gap-0.5 rounded-full bg-pink-50 px-2 py-0.5 text-[10px] font-semibold text-pink-500 border border-pink-100">
                <Sparkles size={10} className="fill-pink-500" /> AI Powered
              </span>
            </span>
            <p className="text-[10px] text-gray-500 font-medium">Applicant Tracking System (ATS) Expert</p>
          </div>
        </div>

        {/* Action Button */}
        {showResetButton && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 active:scale-95"
            id="nav-reset-button"
          >
            <ArrowLeft size={14} />
            Analyze Another
          </button>
        )}
      </div>
    </header>
  );
}
