import { GoogleGenAI, Type } from "@google/genai";
import { getSystemInstruction, buildAnalysisPrompt } from "./promptBuilder.ts";
import { validateAndCleanResponse, ResumeAnalysisResult } from "../validators/responseValidator.ts";

let aiInstance: GoogleGenAI | null = null;

/**
 * Returns a lazily initialized Gemini client.
 * Throws a clear error if the API key is not configured.
 */
export function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is not configured. Please add your Gemini API Key in the Settings > Secrets menu."
      );
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

/**
 * Compares a resume with a job description using Gemini AI.
 * Returns a strongly-typed structured JSON result.
 */
export async function analyzeResumeWithGemini(
  resumeText: string,
  jobDescription: string
): Promise<ResumeAnalysisResult> {
  const client = getGeminiClient();
  const systemInstruction = getSystemInstruction();
  const prompt = buildAnalysisPrompt(resumeText, jobDescription);

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.2, // Low temperature for higher accuracy and alignment
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            resumeScore: {
              type: Type.INTEGER,
              description: "Overall resume design, grammar, phrasing and structure score from 0 to 100.",
            },
            atsScore: {
              type: Type.INTEGER,
              description: "ATS alignment and keyword matching score with the job description from 0 to 100.",
            },
            summary: {
              type: Type.STRING,
              description: "A summary overview of the resume's match with the JD, key findings, and general suitability.",
            },
            matchedSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of key skills, tools, and methodologies that are present in both the resume and JD.",
            },
            missingSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of key skills, tools, and methodologies from the JD that are completely missing from the resume.",
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of distinct strengths, accomplishments, or positive aspects of the resume.",
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of general areas for improvement, soft spots, gaps, or passive phrasing in the resume.",
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific, actionable rephrasing suggestions, detail additions, or corrections to increase the match score.",
            },
            keywordAnalysis: {
              type: Type.OBJECT,
              properties: {
                present: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "High-value industry/job terms and keywords present in the resume.",
                },
                missing: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "ATS critical keywords found in the JD that are absent from the resume.",
                },
              },
              required: ["present", "missing"],
            },
            sectionFeedback: {
              type: Type.OBJECT,
              properties: {
                summary: {
                  type: Type.STRING,
                  description: "Brief professional critique and re-writing recommendations for the resume's summary or objective.",
                },
                skills: {
                  type: Type.STRING,
                  description: "Critique and enhancement suggestions for the skills section.",
                },
                projects: {
                  type: Type.STRING,
                  description: "Critique and enhancement suggestions for the projects/accomplishments section.",
                },
                experience: {
                  type: Type.STRING,
                  description: "Critique and phrasing suggestions for the professional experience/work history section.",
                },
                education: {
                  type: Type.STRING,
                  description: "Critique of education, certs, or credentials relative to what is requested in the JD.",
                },
              },
              required: ["summary", "skills", "projects", "experience", "education"],
            },
            recommendation: {
              type: Type.STRING,
              description: "Final hiring decision recommendation (e.g. Strongly Recommend, Consider with Improvements, Do Not Proceed) with a brief justification.",
            },
          },
          required: [
            "resumeScore",
            "atsScore",
            "summary",
            "matchedSkills",
            "missingSkills",
            "strengths",
            "weaknesses",
            "suggestions",
            "keywordAnalysis",
            "sectionFeedback",
            "recommendation",
          ],
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("No response content received from Gemini.");
    }

    return validateAndCleanResponse(responseText);
  } catch (error: any) {
    console.error("Gemini service analysis failure:", error);
    throw new Error(`Gemini AI analysis failed: ${error.message || error}`);
  }
}
