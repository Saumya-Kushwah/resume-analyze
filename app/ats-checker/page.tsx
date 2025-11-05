// app/ats-checker/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import FileUpload from '@/components/shared/FileUpload';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import ScoreCircle from '@/components/shared/ScoreCircle';
import CategoryBreakdown from '@/components/ats-checker/CategoryBreakdown';
import IssuesList from '@/components/ats-checker/IssuesList';
import KeywordAnalysis from '@/components/ats-checker/KeywordAnalysis';
import { Sparkles, ArrowLeft, Download, RefreshCw } from 'lucide-react';
import type { ATSAnalysisResult } from '@/types';

export default function ATSChecker() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [resumeText, setResumeText] = useState<string>('');
  const [analysis, setAnalysis] = useState<ATSAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setError(null);
    setAnalysis(null);
    setIsUploading(true);

    try {
      // Parse resume
      const formData = new FormData();
      formData.append('file', file);

      const parseResponse = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      });

      const parseResult = await parseResponse.json();

      if (!parseResult.success) {
        throw new Error(parseResult.error || 'Failed to parse resume');
      }

      setResumeText(parseResult.data.rawText);
      
      // Automatically analyze
      await analyzeResume(parseResult.data.rawText);
    } catch (err: any) {
      setError(err.message || 'Failed to upload resume. Please try again.');
      setSelectedFile(null);
    } finally {
      setIsUploading(false);
    }
  };

  const analyzeResume = async (text: string) => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText: text }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Failed to analyze resume');
      }

      setAnalysis(result.data);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResumeText('');
    setAnalysis(null);
    setError(null);
  };

  const handleReanalyze = () => {
    if (resumeText) {
      analyzeResume(resumeText);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ResumeAI
              </span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <Link href="/resume-builder">
                <Button variant="outline">Resume Builder</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
            ATS Resume Checker
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload your resume to get instant ATS compatibility score and detailed feedback
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Upload Section */}
        {!analysis && (
          <div className="max-w-2xl mx-auto">
            <Card className="border-2">
              <CardContent className="pt-6">
                <FileUpload
                  onFileSelect={handleFileSelect}
                  onFileRemove={handleReset}
                  selectedFile={selectedFile}
                  isLoading={isUploading || isAnalyzing}
                />
                {(isUploading || isAnalyzing) && (
                  <div className="mt-8">
                    <LoadingSpinner
                      text={isUploading ? 'Uploading resume...' : 'Analyzing your resume with AI...'}
                      size="lg"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Results Section */}
        {analysis && !isAnalyzing && (
          <div className="space-y-8 animate-slide-up">
            {/* Score Overview */}
            <Card className="border-2 bg-white">
              <CardContent className="pt-8 pb-8">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-bold mb-2">Your ATS Score</h2>
                    <p className="text-gray-600 mb-4">{analysis.summary}</p>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <div className="text-sm text-gray-500">
                        Estimated pass rate:
                      </div>
                      <div className="text-lg font-bold text-blue-600">
                        {analysis.estimatedPassRate}%
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <ScoreCircle score={analysis.score.overall} size="xl" />
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                  <Button onClick={handleReset} variant="outline">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Check Another Resume
                  </Button>
                  <Link href="/resume-builder">
                    <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      Optimize for Job
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Category Breakdown */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Score Breakdown</h2>
              <CategoryBreakdown score={analysis.score} />
            </div>

            {/* Keyword Analysis */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Keyword Analysis</h2>
              <KeywordAnalysis
                found={analysis.score.categories.keywords.found}
                missing={analysis.score.categories.keywords.missing}
              />
            </div>

            {/* Issues and Suggestions */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Detailed Feedback</h2>
              <IssuesList
                criticalIssues={analysis.criticalIssues}
                warnings={analysis.warnings}
                suggestions={analysis.suggestions}
              />
            </div>

            {/* CTA Section */}
            <Card className="border-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardContent className="pt-8 pb-8 text-center">
                <h3 className="text-2xl font-bold mb-4">
                  Ready to Optimize Your Resume?
                </h3>
                <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                  Use our AI-powered Resume Builder to create a job-specific resume that maximizes your ATS score
                </p>
                <Link href="/resume-builder">
                  <Button size="lg" variant="secondary">
                    Go to Resume Builder
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}