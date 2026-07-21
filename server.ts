import express from "express";
import path from "path";
import multer from "multer";
import cors from "cors";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { extractTextFromBuffer } from "./src/server/services/parserService.ts";
import { analyzeResumeWithGemini } from "./src/server/services/geminiService.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function bootstrap() {
  const app = express();
  const PORT = 3000;

  // Basic middleware
  app.use(cors());
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ extended: true, limit: "15mb" }));

  // Multer in-memory storage configuration
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (_req, file, cb) => {
      const allowedExts = [".pdf", ".docx", ".doc", ".txt"];
      const ext = path.extname(file.originalname).toLowerCase();
      
      const allowedMimes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/msword",
        "text/plain",
      ];

      if (allowedExts.includes(ext) || allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error("Unsupported file format. Please upload PDF, DOCX, or TXT."));
      }
    },
  });

  // API Status route
  app.get("/api/health", (_req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Resume Analysis Endpoint
  app.post("/api/analyze", upload.single("resume"), async (req, res): Promise<any> => {
    try {
      const { jobDescription } = req.body;
      const file = req.file;

      // 1. Validation checks
      if (!file) {
        return res.status(400).json({ error: "No resume file was uploaded. Please upload a PDF, DOCX, or TXT file." });
      }

      if (!jobDescription || typeof jobDescription !== "string" || !jobDescription.trim()) {
        return res.status(400).json({ error: "The Job Description field is empty. Please paste a valid job description." });
      }

      console.log(`Starting processing for resume: "${file.originalname}" (${file.size} bytes)`);

      // 2. Extract resume text from buffer
      let resumeText = "";
      try {
        resumeText = await extractTextFromBuffer(file.buffer, file.mimetype, file.originalname);
      } catch (parseError: any) {
        console.error("Parser Service Error:", parseError);
        return res.status(422).json({ error: `Failed to read resume text: ${parseError.message || parseError}` });
      }

      if (!resumeText.trim()) {
        return res.status(422).json({ error: "Could not extract any readable text from the uploaded file." });
      }

      console.log("Resume text extracted successfully. Proceeding with Gemini analysis.");

      // 3. Analyze with Gemini Service
      try {
        const analysisResult = await analyzeResumeWithGemini(resumeText, jobDescription);
        console.log("Resume analysis completed successfully.");
        return res.json(analysisResult);
      } catch (geminiError: any) {
        console.error("Gemini Analysis Error:", geminiError);
        return res.status(502).json({
          error: geminiError.message || "An unexpected error occurred during the AI analysis step. Please try again.",
        });
      }
    } catch (error: any) {
      console.error("Unhandled endpoint error:", error);
      return res.status(500).json({ error: error.message || "An internal server error occurred." });
    }
  });

  // Vite development integration or static production deployment
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting Vite development server middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production static assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Error-handling middleware for Multer or custom errors
  app.use((err: any, _req: any, res: any, _next: any) => {
    console.error("Global express error:", err);
    const statusCode = err.status || 500;
    res.status(statusCode).json({ error: err.message || "An internal error occurred." });
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`====================================================`);
    console.log(`Server listening on port http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`====================================================`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to bootstrap the Express server:", err);
});
