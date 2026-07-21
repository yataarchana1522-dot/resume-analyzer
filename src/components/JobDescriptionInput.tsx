import { useState } from "react";
import { Briefcase, Sparkles } from "lucide-react";

interface JobDescriptionInputProps {
  value: string;
  onChange: (val: string) => void;
}

const JD_TEMPLATES = [
  {
    title: "Senior Full Stack Engineer",
    text: `About the Role:
We are looking for a Senior Full Stack Engineer to build and scale our high-traffic web applications. You will collaborate with cross-functional teams to design, develop, and deploy production-ready services.

Requirements:
- 5+ years of experience with React, Node.js, and TypeScript.
- Strong proficiency in relational databases (PostgreSQL, MySQL) and ORMs (Drizzle, Prisma).
- Deep knowledge of RESTful API design, system design, and software engineering patterns.
- Experience with Cloud hosting (AWS, Google Cloud, Docker, Kubernetes) and CI/CD pipelines.
- Familiarity with Tailwind CSS, Framer Motion, and state management.
- Excellent communication and collaboration skills.`,
  },
  {
    title: "Frontend React Developer",
    text: `About the Role:
Join our creative frontend team as a React Developer to design, craft, and polish interactive SaaS dashboard products with spectacular UI/UX design.

Requirements:
- 3+ years of professional frontend development with React and TypeScript.
- Mastery of responsive layout crafting using Tailwind CSS.
- High-quality animation experience using Framer Motion (motion) or GSAP.
- Experience with state management (Redux, Zustand, Context) and data-fetching hooks (Axios, React Query).
- Deep respect for clean typography, white space, and modular reusable components.
- Passion for visual polish, touch targets, and mobile-first fluid design.`,
  },
  {
    title: "Data Scientist / AI Engineer",
    text: `About the Role:
We are seeking an AI Engineer to integrate advanced machine learning models, search grounding, and generative AI features into our consumer applications.

Requirements:
- Strong programming background in Python, TypeScript, and Node.js.
- Practical experience working with Generative AI SDKs, specifically Google GenAI, OpenAI API, and Vector databases.
- Solid understanding of prompt engineering, model tuning, and structured JSON output formats.
- Familiarity with data analysis toolkits (D3.js, Pandas, NumPy, SQL).
- Strong mathematical background and analytical problem-solving skills.`,
  }
];

export default function JobDescriptionInput({ value, onChange }: JobDescriptionInputProps) {
  const [activeTemplate, setActiveTemplate] = useState<number | null>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onChange(text);
      }
    } catch (err) {
      // Fallback if clipboard API is blocked in iframe
      console.warn("Clipboard access blocked. Please paste manually using Ctrl+V / Cmd+V.");
    }
  };

  const applyTemplate = (index: number) => {
    onChange(JD_TEMPLATES[index].text);
    setActiveTemplate(index);
  };

  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const charCount = value.length;

  return (
    <div className="w-full flex flex-col gap-2.5" id="job-desc-container">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <label className="text-sm font-semibold tracking-tight text-gray-800 flex items-center gap-1.5">
          <Briefcase size={16} className="text-pink-500" />
          Job Description <span className="text-gray-400 font-normal text-xs">(Paste JD details)</span>
        </label>
        
        {/* Template badges */}
        <div className="flex flex-wrap gap-1.5" id="jd-template-triggers">
          <span className="text-[10px] text-gray-400 flex items-center gap-0.5 font-medium pr-1">
            <Sparkles size={10} className="text-pink-500" /> Templates:
          </span>
          {JD_TEMPLATES.map((tpl, i) => (
            <button
              key={i}
              type="button"
              onClick={() => applyTemplate(i)}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium border transition ${
                activeTemplate === i
                  ? "bg-pink-500 text-white border-pink-500 shadow-sm"
                  : "bg-white text-gray-500 border-gray-200 hover:border-pink-200 hover:text-pink-600"
              }`}
            >
              {tpl.title.split(" ")[1] || tpl.title}
            </button>
          ))}
        </div>
      </div>

      <div className="relative group">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the full job description or duties & requirements here..."
          className="w-full min-h-[220px] max-h-[400px] p-4 text-sm bg-white border border-gray-200 rounded-2xl focus:border-pink-500 focus:ring-1 focus:ring-pink-500/30 transition duration-150 resize-y leading-relaxed outline-none"
          id="job-desc-textarea"
        />
        
        {!value && (
          <button
            type="button"
            onClick={handlePaste}
            className="absolute right-3.5 bottom-3.5 flex items-center gap-1 rounded-lg border border-gray-150 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-gray-500 shadow-sm transition hover:bg-gray-50 hover:text-gray-800 active:scale-95"
            title="Paste from clipboard"
          >
            Paste Text
          </button>
        )}
      </div>

      {/* Meta indicators */}
      <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 px-1">
        <span>{charCount > 0 ? `${wordCount} words` : "Empty"}</span>
        <span>{charCount} / 8000 chars</span>
      </div>
    </div>
  );
}
