export interface KeywordAnalysis {
  present: string[];
  missing: string[];
}

export interface SectionFeedback {
  summary: string;
  skills: string;
  projects: string;
  experience: string;
  education: string;
}

export interface ResumeAnalysisResult {
  resumeScore: number;
  atsScore: number;
  summary: string;
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywordAnalysis: KeywordAnalysis;
  sectionFeedback: SectionFeedback;
  recommendation: string;
}

export type LoadingStep = 
  | "idle"
  | "reading"
  | "extracting"
  | "analyzing"
  | "comparing"
  | "calculating"
  | "generating"
  | "preparing";

export interface LoadingStepMeta {
  id: LoadingStep;
  label: string;
  description: string;
}
