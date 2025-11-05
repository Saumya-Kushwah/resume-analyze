// app/api/analyze-resume/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { analyzeResumeForATS } from '@/lib/gemini';
import type { APIResponse, ATSAnalysisResult } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resumeText } = body;

    if (!resumeText || typeof resumeText !== 'string') {
      return NextResponse.json<APIResponse<null>>(
        { 
          success: false, 
          error: 'Resume text is required' 
        },
        { status: 400 }
      );
    }

    if (resumeText.trim().length < 100) {
      return NextResponse.json<APIResponse<null>>(
        { 
          success: false, 
          error: 'Resume text is too short. Please provide a complete resume.' 
        },
        { status: 400 }
      );
    }

    // Call Gemini API for ATS analysis
    const analysis = await analyzeResumeForATS(resumeText);

    return NextResponse.json<APIResponse<ATSAnalysisResult>>({
      success: true,
      data: analysis,
      message: 'Resume analyzed successfully'
    });

  } catch (error: any) {
    console.error('ATS analysis error:', error);
    
    // Handle Gemini API specific errors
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
        error: 'Failed to analyze resume. Please try again.' 
      },
      { status: 500 }
    );
  }
}

export const runtime = 'nodejs';
export const maxDuration = 30; // 30 seconds timeout