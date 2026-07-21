import * as pdf from "pdf-parse";
import mammoth from "mammoth";

const parsePdf = (pdf as any).default || pdf;

/**
 * Service to extract raw text content from various file formats.
 */
export async function extractTextFromBuffer(
  buffer: Buffer,
  mimeType: string,
  fileName: string
): Promise<string> {
  const normalizedMime = mimeType.toLowerCase();

  // Handle PDF
  if (normalizedMime === "application/pdf" || fileName.endsWith(".pdf")) {
    try {
      const data = await parsePdf(buffer);
      if (!data || !data.text) {
        throw new Error("No text content found in PDF file.");
      }
      return data.text;
    } catch (error: any) {
      console.error("Error parsing PDF:", error);
      throw new Error(`Failed to parse PDF resume: ${error.message || error}`);
    }
  }

  // Handle DOCX / DOC
  if (
    normalizedMime === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    normalizedMime === "application/msword" ||
    fileName.endsWith(".docx") ||
    fileName.endsWith(".doc")
  ) {
    try {
      const result = await mammoth.extractRawText({ buffer });
      if (!result || !result.value) {
        throw new Error("No text content found in Word document.");
      }
      return result.value;
    } catch (error: any) {
      console.error("Error parsing Word document:", error);
      throw new Error(`Failed to parse DOCX resume: ${error.message || error}`);
    }
  }

  // Handle Plain Text
  if (
    normalizedMime === "text/plain" ||
    fileName.endsWith(".txt") ||
    fileName.endsWith(".rtf")
  ) {
    try {
      return buffer.toString("utf-8");
    } catch (error: any) {
      console.error("Error reading plain text file:", error);
      throw new Error(`Failed to read plain text resume: ${error.message || error}`);
    }
  }

  throw new Error(`Unsupported file type: ${mimeType}. Please upload a PDF, DOCX, or TXT file.`);
}
