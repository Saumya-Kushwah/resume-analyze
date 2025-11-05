// app/resume-builder/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FileUpload from '@/components/shared/FileUpload';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import JobDescriptionInput from '@/components/resume-builder/JobDescriptionInput';
import MatchScoreCard from '@/components/resume-builder/MatchScoreCard';
import SuggestionsPanel from '@/components/resume-builder/SuggestionsPanel';
import { Sparkles, ArrowLeft, FileText, Briefcase, Zap } from 'lucide-react';
import type { OptimizationSuggestion, JobMatchAnalysis } from '@/types';

export default function ResumeBuilder() {
  const [activeTab, setActiveTab] = useState<'upload' | 'optimize'>('upload');
  
  // Resume state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState<string>('');
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  
  // Job description state
  const [jobData, setJobData] = useState<{
    title: string;
    company: string;
    description: string;
  } | null>(null);
  
  // Optimization state
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [suggestions, setSuggestions] = useState<OptimizationSuggestion[]>([]);
  const [matchAnalysis, setMatchAnalysis] = useState<JobMatchAnalysis | null>(null);
  const [improvementSummary, setImprovementSummary] = useState<string>('');
  
  const [error, setError] = useState<string | null>(null);

  // Handle resume upload
  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setError(null);
    setIsUploadingResume(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Failed to parse resume');
      }

      setResumeText(result.data.rawText);
      setActiveTab('optimize');
    } catch (err: any) {
      setError(err.message || 'Failed to upload resume. Please try again.');
      setSelectedFile(null);
    } finally {
      setIsUploadingResume(false);
    }
  };

  // Handle job description submission and optimization
  const handleJobSubmit = async (data: {
    title: string;
    company: string;
    description: string;
  }) => {
    setJobData(data);
    setError(null);
    setIsOptimizing(true);

    try {
      const response = await fetch('/api/optimize-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          jobDescription: data.description,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Failed to optimize resume');
      }

      setSuggestions(result.data.suggestions);
      setMatchAnalysis(result.data.jobMatch);
      setImprovementSummary(result.data.improvementSummary);
    } catch (err: any) {
      setError(err.message || 'Failed to optimize resume. Please try again.');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResumeText('');
    setJobData(null);
    setSuggestions([]);
    setMatchAnalysis(null);
    setImprovementSummary('');
    setError(null);
    setActiveTab('upload');
  };

  const handleApplySuggestion = (suggestion: OptimizationSuggestion) => {
    // In a real implementation, this would update the resume text
    console.log('Applying suggestion:', suggestion);
  };

  const handleApplyAll = () => {
    // In a real implementation, this would apply all suggestions
    console.log('Applying all suggestions');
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
              <Link href="/ats-checker">
                <Button variant="outline">ATS Checker</Button>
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
            AI Resume Builder
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Optimize your resume for any job description with AI-powered suggestions
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Progress Indicator */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center space-x-2 ${selectedFile ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedFile ? 'bg-green-100' : 'bg-gray-200'}`}>
                {selectedFile ? <FileText className="w-4 h-4" /> : '1'}
              </div>
              <span className="text-sm font-medium">Upload Resume</span>
            </div>
            <div className={`h-1 w-20 ${selectedFile ? 'bg-green-600' : 'bg-gray-300'}`} />
            <div className={`flex items-center space-x-2 ${jobData ? 'text-green-600' : selectedFile ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${jobData ? 'bg-green-100' : selectedFile ? 'bg-blue-100' : 'bg-gray-200'}`}>
                {jobData ? <Briefcase className="w-4 h-4" /> : '2'}
              </div>
              <span className="text-sm font-medium">Add Job Description</span>
            </div>
            <div className={`h-1 w-20 ${matchAnalysis ? 'bg-green-600' : 'bg-gray-300'}`} />
            <div className={`flex items-center space-x-2 ${matchAnalysis ? 'text-green-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${matchAnalysis ? 'bg-green-100' : 'bg-gray-200'}`}>
                {matchAnalysis ? <Zap className="w-4 h-4" /> : '3'}
              </div>
              <span className="text-sm font-medium">Get Suggestions</span>
            </div>
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="upload" disabled={isUploadingResume || isOptimizing}>
              <FileText className="w-4 h-4 mr-2" />
              Resume
            </TabsTrigger>
            <TabsTrigger value="optimize" disabled={!selectedFile || isUploadingResume || isOptimizing}>
              <Briefcase className="w-4 h-4 mr-2" />
              Optimize
            </TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload">
            <div className="max-w-2xl mx-auto">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <FileUpload
                    onFileSelect={handleFileSelect}
                    onFileRemove={handleReset}
                    selectedFile={selectedFile}
                    isLoading={isUploadingResume}
                  />
                  {isUploadingResume && (
                    <div className="mt-8">
                      <LoadingSpinner text="Parsing your resume..." size="lg" />
                    </div>
                  )}
                  {selectedFile && !isUploadingResume && (
                    <div className="mt-6 text-center">
                      <Button
                        onClick={() => setActiveTab('optimize')}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      >
                        Continue to Job Description
                        <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Optimize Tab */}
          <TabsContent value="optimize">
            {!matchAnalysis ? (
              <div className="max-w-3xl mx-auto">
                <JobDescriptionInput
                  onSubmit={handleJobSubmit}
                  isLoading={isOptimizing}
                />
                {isOptimizing && (
                  <div className="mt-8">
                    <LoadingSpinner
                      text="Analyzing job description and optimizing your resume..."
                      size="lg"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-6 animate-slide-up">
                {/* Left Column - Match Score & Summary */}
                <div className="lg:col-span-1 space-y-6">
                  <MatchScoreCard matchAnalysis={matchAnalysis} />
                  
                  {improvementSummary && (
                    <Card className="border-2">
                      <CardContent className="pt-6">
                        <h3 className="font-semibold mb-3 flex items-center space-x-2">
                          <Zap className="w-5 h-5 text-yellow-600" />
                          <span>Improvement Summary</span>
                        </h3>
                        <p className="text-sm text-gray-700">{improvementSummary}</p>
                      </CardContent>
                    </Card>
                  )}

                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="w-full"
                  >
                    Start Over
                  </Button>
                </div>

                {/* Right Column - Suggestions */}
                <div className="lg:col-span-2">
                  <SuggestionsPanel
                    suggestions={suggestions}
                    onApplySuggestion={handleApplySuggestion}
                    onApplyAll={handleApplyAll}
                  />
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}