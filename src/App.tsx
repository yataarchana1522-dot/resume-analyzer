import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, FileSearch, HelpCircle, FileText, ArrowRight, AlertCircle, RefreshCw } from "lucide-react";
import Navbar from "./components/Navbar.tsx";
import Footer from "./components/Footer.tsx";
import ResumeUploader from "./components/ResumeUploader.tsx";
import JobDescriptionInput from "./components/JobDescriptionInput.tsx";
import LoadingScreen from "./components/LoadingScreen.tsx";
import Dashboard from "./components/Dashboard.tsx";
import { ResumeAnalysisResult, LoadingStep } from "./types.ts";

export default function App() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState<string>("");
  const [loadingStep, setLoadingStep] = useState<LoadingStep>("idle");
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);

  // Core API trigger handler
  const handleAnalyze = async () => {
    if (!resumeFile) {
      setError("Please upload your resume file first.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please paste or select a job description to analyze against.");
      return;
    }

    setError(null);
    setLoadingStep("reading");

    // Form data preparation
    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("jobDescription", jobDescription);

    // Sequential fake steps to create a beautiful, dynamic pacing during API request
    const stepIntervals: { step: LoadingStep; delay: number }[] = [
      { step: "extracting", delay: 1000 },
      { step: "analyzing", delay: 2000 },
      { step: "comparing", delay: 3500 },
      { step: "calculating", delay: 5000 },
      { step: "generating", delay: 6500 },
      { step: "preparing", delay: 8000 },
    ];

    const timeouts = stepIntervals.map(({ step, delay }) => 
      setTimeout(() => {
        setLoadingStep((current) => {
          // Only advance if we are still loading
          if (current !== "idle" && current !== "preparing") {
            return step;
          }
          return current;
        });
      }, delay)
    );

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      // Clear the fake pacing timers once response comes back
      timeouts.forEach(clearTimeout);

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status ${response.status}`);
      }

      const result: ResumeAnalysisResult = await response.json();
      
      // Ensure smooth finishing loading step
      setLoadingStep("preparing");
      setTimeout(() => {
        setAnalysisResult(result);
        setLoadingStep("idle");
      }, 600);

    } catch (err: any) {
      timeouts.forEach(clearTimeout);
      console.error("Analysis execution error:", err);
      setError(err.message || "An unexpected error occurred. Please verify your file format or API keys and try again.");
      setLoadingStep("idle");
    }
  };

  const handleReset = () => {
    setResumeFile(null);
    setJobDescription("");
    setAnalysisResult(null);
    setError(null);
    setLoadingStep("idle");
  };

  const isFormValid = resumeFile !== null && jobDescription.trim().length > 10;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FCFCFD]" id="app-viewport">
      {/* Header element */}
      <Navbar onReset={handleReset} showResetButton={analysisResult !== null} />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          
          {/* 1. Loading screen view */}
          {loadingStep !== "idle" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="w-full flex justify-center items-center"
            >
              <LoadingScreen currentStep={loadingStep} />
            </motion.div>
          )}

          {/* 2. Dashboard screen view */}
          {loadingStep === "idle" && analysisResult && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <Dashboard data={analysisResult} onReset={handleReset} />
            </motion.div>
          )}

          {/* 3. Main configuration input forms */}
          {loadingStep === "idle" && !analysisResult && (
            <motion.div
              key="inputs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full max-w-4xl mx-auto flex flex-col items-center"
            >
              {/* Promotional Display Hero */}
              <div className="text-center max-w-2xl mb-10 sm:mb-12">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 border border-pink-100 px-3 py-1 text-xs font-bold text-pink-600 shadow-sm">
                  <Sparkles size={12} className="fill-pink-500" />
                  Optimize Your Application Rate
                </span>
                <h1 className="font-display text-4xl sm:text-5xl font-black text-gray-900 tracking-tight mt-4 leading-[1.1]">
                  Fine-Tune Your Resume <br />
                  <span className="text-pink-500">For Modern ATS Systems</span>
                </h1>
                <p className="text-sm sm:text-base text-gray-500 mt-4 leading-relaxed font-normal">
                  Our advanced deep semantic parser maps your skills, experience, and keywords against target roles instantly using Google Gemini-3.5-Flash.
                </p>
              </div>

              {/* Error messages banner */}
              {error && (
                <div 
                  className="w-full mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-semibold text-left flex gap-3 items-start shadow-sm"
                  id="app-error-banner"
                >
                  <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
                  <div className="flex-1 flex justify-between items-start">
                    <span>{error}</span>
                    <button 
                      onClick={() => setError(null)} 
                      className="text-xs text-red-400 hover:text-red-700 underline font-normal cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}

              {/* Form panel container */}
              <div 
                className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm"
                id="main-uploader-form"
              >
                {/* Column 1: File selector */}
                <div className="flex flex-col gap-1">
                  <ResumeUploader selectedFile={resumeFile} onFileSelect={setResumeFile} />
                </div>

                {/* Column 2: Textarea input */}
                <div className="flex flex-col gap-1 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
                  <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
                </div>
              </div>

              {/* Action CTA Button */}
              <div className="mt-8 flex flex-col items-center gap-2">
                <button
                  type="button"
                  disabled={!isFormValid}
                  onClick={handleAnalyze}
                  className={`group flex items-center justify-center gap-2 rounded-2xl px-12 py-4 text-sm font-bold shadow-lg transition-all duration-150 outline-none ${
                    isFormValid
                      ? "bg-pink-500 hover:bg-pink-600 text-white shadow-pink-500/10 hover:shadow-pink-500/20 active:scale-[0.98] cursor-pointer"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                  id="start-analysis-button"
                >
                  <FileSearch size={16} />
                  Analyze Profile
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition" />
                </button>
                <p className="text-[10px] text-gray-400 font-medium">All processing occurs transiently in-memory. Zero document retention.</p>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer element */}
      <Footer />
    </div>
  );
}
