// lib/pdf-parser.ts
import mammoth from "mammoth";

/**
 * Main function to parse any supported resume file.
 * Supports PDF, DOCX, and TXT formats.
 */
export async function parseResume(file: File): Promise<string> {
  const fileType = file.type;

  if (fileType === "application/pdf") {
    return await parsePDF(file);
  } else if (
    fileType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    fileType === "application/msword"
  ) {
    return await parseDOCX(file);
  } else if (fileType === "text/plain") {
    return await file.text();
  } else {
    throw new Error(
      "Unsupported file type. Please upload PDF, DOCX, or TXT file."
    );
  }
}

/**
 * ✅ Dynamically imports pdf-parse (works with ESM & CJS)
 * Parses PDF files and extracts text content.
 */
async function parsePDF(file: File): Promise<string> {
  try {
    const { default: pdfParse } = await import("pdf-parse");
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const data = await pdfParse(buffer);
    return data.text;
  } catch (error) {
    console.error("PDF parsing error:", error);
    throw new Error(
      "Failed to parse PDF file. Please ensure the PDF is not corrupted."
    );
  }
}

/**
 * Parses DOCX (Word) files using Mammoth.
 */
async function parseDOCX(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  } catch (error) {
    console.error("DOCX parsing error:", error);
    throw new Error(
      "Failed to parse DOCX file. Please ensure the file is not corrupted."
    );
  }
}

/**
 * Extracts structured data such as name, email, phone, and common resume sections.
 */
export function extractStructuredData(text: string): {
  sections: Record<string, string>;
  email?: string;
  phone?: string;
  name?: string;
} {
  const sections: Record<string, string> = {};

  // Common section headers
  const sectionPatterns = [
    /(?:^|\n)(EXPERIENCE|WORK EXPERIENCE|PROFESSIONAL EXPERIENCE|EMPLOYMENT HISTORY)(?:\n|:)/i,
    /(?:^|\n)(EDUCATION|ACADEMIC BACKGROUND)(?:\n|:)/i,
    /(?:^|\n)(SKILLS|TECHNICAL SKILLS|CORE COMPETENCIES)(?:\n|:)/i,
    /(?:^|\n)(PROJECTS|KEY PROJECTS)(?:\n|:)/i,
    /(?:^|\n)(CERTIFICATIONS|CERTIFICATES)(?:\n|:)/i,
    /(?:^|\n)(SUMMARY|PROFESSIONAL SUMMARY|PROFILE)(?:\n|:)/i,
  ];

  // Extract email
  const emailMatch = text.match(/[\w\.-]+@[\w\.-]+\.\w+/);
  const email = emailMatch ? emailMatch[0] : undefined;

  // Extract phone
  const phoneMatch = text.match(
    /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/
  );
  const phone = phoneMatch ? phoneMatch[0] : undefined;

  // Extract name (usually first non-empty line)
  const lines = text.split("\n").filter((line) => line.trim());
  const name = lines[0]?.trim();

  // Parse sections
  let currentSection = "header";
  let currentContent = "";

  const textLines = text.split("\n");

  for (const line of textLines) {
    let foundSection = false;

    for (const pattern of sectionPatterns) {
      const match = line.match(pattern);
      if (match) {
        if (currentContent.trim()) {
          sections[currentSection] = currentContent.trim();
        }
        currentSection = match[1].toLowerCase().replace(/\s+/g, "_");
        currentContent = "";
        foundSection = true;
        break;
      }
    }

    if (!foundSection) {
      currentContent += line + "\n";
    }
  }

  // Add final section
  if (currentContent.trim()) {
    sections[currentSection] = currentContent.trim();
  }

  return { sections, email, phone, name };
}

/**
 * Validates uploaded resume file size and type.
 */
export function validateResumeFile(file: File): {
  valid: boolean;
  error?: string;
} {
  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    return { valid: false, error: "File size exceeds 5MB limit" };
  }

  const allowedTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
    "text/plain",
  ];

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: "Invalid file type. Please upload PDF, DOCX, or TXT file",
    };
  }

  return { valid: true };
}

/**
 * Cleans up and normalizes text extracted from resumes.
 */
export function cleanResumeText(text: string): string {
  return text
    .replace(/\s+/g, " ") // Remove excessive whitespace
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "") // Remove invisible characters
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
