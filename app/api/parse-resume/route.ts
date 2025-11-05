// app/api/parse-resume/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { parseResume, cleanResumeText, extractStructuredData } from '@/lib/pdf-parser';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      );
    }

    // Parse the resume
    const rawText = await parseResume(file);
    
    if (!rawText || rawText.trim().length < 100) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Could not extract text from resume. Please ensure the file contains readable text.' 
        },
        { status: 400 }
      );
    }

    // Clean and structure the text
    const cleanedText = cleanResumeText(rawText);
    const structuredData = extractStructuredData(cleanedText);

    return NextResponse.json({
      success: true,
      data: {
        rawText: cleanedText,
        ...structuredData,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
      }
    });
  } catch (error: any) {
    console.error('Parse resume error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Failed to parse resume' 
      },
      { status: 500 }
    );
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};