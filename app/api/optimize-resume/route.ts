// app/api/optimize-resume/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { generateOptimizedResume, analyzeJobMatch } from '@/lib/gemini';
import type { APIResponse, OptimizationSuggestion, JobMatchAnalysis } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resumeText, jobDescription, focusAreas } = body;

    // Validation
    if (!resumeText || typeof resumeText !== 'string') {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: 'Resume text is required' },
        { status: 400 }
      );
    }

    if (!jobDescription || typeof jobDescription !== 'string') {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: 'Job description is required' },
        { status: 400 }
      );
    }

    if (resumeText.trim().length < 100) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: 'Resume text is too short' },
        { status: 400 }
      );
    }

    if (jobDescription.trim().length < 50) {
      return NextResponse.json<APIResponse<null>>(
        { success: false, error: 'Job description is too short' },
        { status: 400 }
      );
    }

    // Run both analyses in parallel
    const [optimizationResult, matchAnalysis] = await Promise.all([
      generateOptimizedResume(resumeText, jobDescription, focusAreas),
      analyzeJobMatch(resumeText, jobDescription)
    ]);

    return NextResponse.json<APIResponse<{
      suggestions: OptimizationSuggestion[];
      jobMatch: JobMatchAnalysis;
      improvementSummary: string;
      estimatedATSImprovement: number;
    }>>({
      success: true,
      data: {
        suggestions: optimizationResult.suggestions,
        jobMatch: matchAnalysis,
        improvementSummary: optimizationResult.improvementSummary,
        estimatedATSImprovement: optimizationResult.estimatedATSImprovement
      },
      message: 'Resume optimization completed successfully'
    });

  } catch (error: any) {
    console.error('Resume optimization error:', error);
    
    if (error.message?.includes('API key')) {
      return NextResponse.json<APIResponse<null>>(
        { 
          success: false, 
          error: 'AI service configuration error. Please contact support.' 
        },
        { status: 500 }
      );
    }

    return NextResponse.json<APIResponse<null>>(
      { 
        success: false, 
        error: 'Failed to optimize resume. Please try again.' 
      },
      { status: 500 }
    );
  }
}

export const runtime = 'nodejs';
export const maxDuration = 45; // 45 seconds timeout for optimization