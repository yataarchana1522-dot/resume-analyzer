export interface ResumeAnalysisResult {
  resumeScore: number;
  atsScore: number;
  summary: string;
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywordAnalysis: {
    present: string[];
    missing: string[];
  };
  sectionFeedback: {
    summary: string;
    skills: string;
    projects: string;
    experience: string;
    education: string;
  };
  recommendation: string;
}

/**
 * Validates, cleans, and structures the response received from the Gemini API.
 * Ensures all requested schema fields exist and are of correct types.
 */
export function validateAndCleanResponse(rawJson: any): ResumeAnalysisResult {
  // Safe parsing helper if input is a string
  let parsed: any = rawJson;
  if (typeof rawJson === "string") {
    try {
      // Clean potential markdown blocks like ```json ... ```
      let cleaned = rawJson.trim();
      if (cleaned.startsWith("```")) {
        cleaned = cleaned.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
      }
      parsed = JSON.parse(cleaned);
    } catch (error) {
      console.error("Failed to parse Gemini output as JSON. Raw output was:", rawJson);
      throw new Error("The AI returned an invalid response format. Please try again.");
    }
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid analysis output. Expected a JSON object.");
  }

  // Ensure safe types and apply defaults
  const resumeScore = Math.min(100, Math.max(0, Number(parsed.resumeScore) || 0));
  const atsScore = Math.min(100, Math.max(0, Number(parsed.atsScore) || 0));
  const summary = String(parsed.summary || "").trim();
  
  const matchedSkills = Array.isArray(parsed.matchedSkills)
    ? parsed.matchedSkills.map(String)
    : [];
  const missingSkills = Array.isArray(parsed.missingSkills)
    ? parsed.missingSkills.map(String)
    : [];
  const strengths = Array.isArray(parsed.strengths)
    ? parsed.strengths.map(String)
    : [];
  const weaknesses = Array.isArray(parsed.weaknesses)
    ? parsed.weaknesses.map(String)
    : [];
  const suggestions = Array.isArray(parsed.suggestions)
    ? parsed.suggestions.map(String)
    : [];

  const rawKeywordAnalysis = parsed.keywordAnalysis || {};
  const keywordAnalysis = {
    present: Array.isArray(rawKeywordAnalysis.present)
      ? rawKeywordAnalysis.present.map(String)
      : [],
    missing: Array.isArray(rawKeywordAnalysis.missing)
      ? rawKeywordAnalysis.missing.map(String)
      : [],
  };

  const rawSectionFeedback = parsed.sectionFeedback || {};
  const sectionFeedback = {
    summary: String(rawSectionFeedback.summary || "No specific feedback provided.").trim(),
    skills: String(rawSectionFeedback.skills || "No specific feedback provided.").trim(),
    projects: String(rawSectionFeedback.projects || "No specific feedback provided.").trim(),
    experience: String(rawSectionFeedback.experience || "No specific feedback provided.").trim(),
    education: String(rawSectionFeedback.education || "No specific feedback provided.").trim(),
  };

  const recommendation = String(parsed.recommendation || "").trim();

  return {
    resumeScore,
    atsScore,
    summary,
    matchedSkills,
    missingSkills,
    strengths,
    weaknesses,
    suggestions,
    keywordAnalysis,
    sectionFeedback,
    recommendation,
  };
}
