import { Shield, HelpCircle, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white py-8" id="footer-container">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-left">
            <span className="font-display text-sm font-bold text-gray-800">Resume Analyzer</span>
            <p className="mt-1 text-xs text-gray-400">
              © {new Date().getFullYear()} Resume Analyzer. Secure, transient, and private ATS feedback system.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-gray-500">
            <span className="flex items-center gap-1 hover:text-gray-900 cursor-help" title="No uploaded resumes are saved permanently. All sessions run on temporary memory.">
              <Shield size={14} className="text-emerald-500" /> Private & Secure
            </span>
            <span className="flex items-center gap-1 hover:text-gray-900 cursor-help" title="Fully conforms to standard Applicant Tracking System (ATS) keyword criteria.">
              <FileText size={14} className="text-blue-500" /> ATS Standard Compliant
            </span>
            <span className="flex items-center gap-1 hover:text-gray-900 cursor-help" title="Powered by Google Gemini-3.5-Flash model with low temperature for maximum semantic accuracy.">
              <HelpCircle size={14} className="text-pink-500" /> Gemini-3.5-Flash Engine
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
