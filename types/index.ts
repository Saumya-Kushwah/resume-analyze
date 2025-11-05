// types/index.ts

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  portfolio?: string;
  github?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements?: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
}

export interface Resume {
  id: string;
  personalInfo: PersonalInfo;
  summary: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: {
    technical: string[];
    soft: string[];
  };
  projects?: Project[];
  certifications?: Certification[];
  languages?: string[];
  rawText?: string;
}

export interface ATSScoreBreakdown {
  overall: number;
  categories: {
    formatting: {
      score: number;
      issues: string[];
      suggestions: string[];
    };
    keywords: {
      score: number;
      found: string[];
      missing: string[];
      suggestions: string[];
    };
    content: {
      score: number;
      strengths: string[];
      weaknesses: string[];
      suggestions: string[];
    };
    structure: {
      score: number;
      issues: string[];
      suggestions: string[];
    };
  };
}

export interface ATSAnalysisResult {
  score: ATSScoreBreakdown;
  criticalIssues: Issue[];
  warnings: Issue[];
  suggestions: Issue[];
  summary: string;
  estimatedPassRate: number;
}

export interface Issue {
  type: 'critical' | 'warning' | 'suggestion';
  category: 'formatting' | 'keywords' | 'content' | 'structure';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  howToFix: string;
}

export interface JobDescription {
  title: string;
  company: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  niceToHave?: string[];
  rawText: string;
}

export interface JobMatchAnalysis {
  matchScore: number;
  keywordsMatch: {
    matched: string[];
    missing: string[];
    percentage: number;
  };
  skillsMatch: {
    matched: string[];
    missing: string[];
    percentage: number;
  };
  experienceMatch: {
    score: number;
    relevantExperience: string[];
    gaps: string[];
  };
  recommendations: string[];
}

export interface OptimizationSuggestion {
  section: 'summary' | 'experience' | 'skills' | 'education' | 'projects';
  itemId?: string;
  type: 'add' | 'modify' | 'remove' | 'reorder';
  priority: 'high' | 'medium' | 'low';
  current?: string;
  suggested: string;
  reason: string;
  keywords: string[];
}

export interface OptimizedResume {
  resume: Resume;
  suggestions: OptimizationSuggestion[];
  jobMatch: JobMatchAnalysis;
  atsScore: number;
  improvementSummary: string;
}

export interface UploadedFile {
  name: string;
  size: number;
  type: string;
  content: string;
  parsedData?: Resume;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type ResumeSection = 
  | 'personalInfo' 
  | 'summary' 
  | 'workExperience' 
  | 'education' 
  | 'skills' 
  | 'projects' 
  | 'certifications';