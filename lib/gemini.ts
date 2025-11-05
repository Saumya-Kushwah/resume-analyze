// lib/gemini.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const geminiModel = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash",
  generationConfig: {
    temperature: 0.7,
    topP: 0.95,
    topK: 40,
    maxOutputTokens: 8192,
  }
});

export async function analyzeResumeForATS(resumeText: string) {
  const prompt = `You are an expert ATS (Applicant Tracking System) analyzer. Analyze the following resume and provide a detailed ATS compatibility score.

Resume:
${resumeText}

Provide your analysis in the following JSON format (respond ONLY with valid JSON, no markdown):
{
  "score": {
    "overall": <number 0-100>,
    "categories": {
      "formatting": {
        "score": <number 0-100>,
        "issues": [<array of specific formatting issues>],
        "suggestions": [<array of formatting improvement suggestions>]
      },
      "keywords": {
        "score": <number 0-100>,
        "found": [<array of good keywords found>],
        "missing": [<array of commonly expected keywords>],
        "suggestions": [<array of keyword improvement suggestions>]
      },
      "content": {
        "score": <number 0-100>,
        "strengths": [<array of content strengths>],
        "weaknesses": [<array of content weaknesses>],
        "suggestions": [<array of content improvement suggestions>]
      },
      "structure": {
        "score": <number 0-100>,
        "issues": [<array of structural issues>],
        "suggestions": [<array of structural improvement suggestions>]
      }
    }
  },
  "criticalIssues": [
    {
      "type": "critical",
      "category": "<formatting|keywords|content|structure>",
      "title": "<short title>",
      "description": "<detailed description>",
      "impact": "<high|medium|low>",
      "howToFix": "<specific fix instructions>"
    }
  ],
  "warnings": [<similar structure to criticalIssues>],
  "suggestions": [<similar structure to criticalIssues>],
  "summary": "<overall summary of the resume's ATS compatibility>",
  "estimatedPassRate": <number 0-100>
}

Focus on:
1. ATS-friendly formatting (no tables, columns, headers/footers)
2. Standard section headers
3. Keyword optimization
4. Quantifiable achievements
5. Action verbs usage
6. Contact information format
7. File compatibility issues`;

  const result = await geminiModel.generateContent(prompt);
  const response = result.response.text();
  
  // Clean up response to extract JSON
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse Gemini response");
  }
  
  return JSON.parse(jsonMatch[0]);
}

export async function analyzeJobMatch(resumeText: string, jobDescription: string) {
  const prompt = `You are an expert career consultant. Analyze how well this resume matches the job description.

Resume:
${resumeText}

Job Description:
${jobDescription}

Provide your analysis in the following JSON format (respond ONLY with valid JSON, no markdown):
{
  "matchScore": <number 0-100>,
  "keywordsMatch": {
    "matched": [<array of matching keywords>],
    "missing": [<array of missing important keywords>],
    "percentage": <number 0-100>
  },
  "skillsMatch": {
    "matched": [<array of matching skills>],
    "missing": [<array of missing required skills>],
    "percentage": <number 0-100>
  },
  "experienceMatch": {
    "score": <number 0-100>,
    "relevantExperience": [<array of relevant experience points>],
    "gaps": [<array of experience gaps>]
  },
  "recommendations": [<array of specific recommendations to improve match>]
}`;

  const result = await geminiModel.generateContent(prompt);
  const response = result.response.text();
  
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse Gemini response");
  }
  
  return JSON.parse(jsonMatch[0]);
}

export async function generateOptimizedResume(
  resumeText: string,
  jobDescription: string,
  focusAreas?: string[]
) {
  const focusSection = focusAreas && focusAreas.length > 0 
    ? `Focus particularly on: ${focusAreas.join(", ")}`
    : "";

  const prompt = `You are an expert resume writer. Optimize this resume for the given job description while maintaining truthfulness and the candidate's authentic experience.

Resume:
${resumeText}

Job Description:
${jobDescription}

${focusSection}

Provide optimization suggestions in the following JSON format (respond ONLY with valid JSON, no markdown):
{
  "suggestions": [
    {
      "section": "<summary|experience|skills|education|projects>",
      "itemId": "<optional: ID if modifying specific item>",
      "type": "<add|modify|remove|reorder>",
      "priority": "<high|medium|low>",
      "current": "<current text if modifying>",
      "suggested": "<suggested new text>",
      "reason": "<explanation of why this change helps>",
      "keywords": [<array of job keywords this addresses>]
    }
  ],
  "improvementSummary": "<overall summary of improvements>",
  "estimatedATSImprovement": <number: percentage points of ATS score improvement>
}

Guidelines:
1. Add relevant keywords naturally
2. Quantify achievements where possible
3. Use action verbs from job description
4. Highlight relevant skills and experience
5. Maintain truthfulness - don't fabricate experience
6. Prioritize changes that address job requirements`;

  const result = await geminiModel.generateContent(prompt);
  const response = result.response.text();
  
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse Gemini response");
  }
  
  return JSON.parse(jsonMatch[0]);
}

export async function enhanceBulletPoint(
  bulletPoint: string,
  jobContext: string,
  jobDescription: string
) {
  const prompt = `You are an expert resume writer. Enhance this bullet point to better match the job requirements while keeping it truthful.

Current Bullet Point:
${bulletPoint}

Job Context (role/company):
${jobContext}

Job Description:
${jobDescription}

Provide 3 enhanced versions in JSON format (respond ONLY with valid JSON, no markdown):
{
  "enhanced": [
    {
      "version": "<enhanced bullet point 1>",
      "improvements": [<array of what was improved>],
      "keywords": [<array of job keywords added>],
      "score": <number 0-100: how well it matches job>
    }
  ]
}

Guidelines:
1. Start with strong action verbs
2. Add metrics and quantifiable results where appropriate
3. Include relevant keywords from job description
4. Keep it concise (1-2 lines)
5. Make it achievement-focused`;

  const result = await geminiModel.generateContent(prompt);
  const response = result.response.text();
  
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("Failed to parse Gemini response");
  }
  
  return JSON.parse(jsonMatch[0]);
}