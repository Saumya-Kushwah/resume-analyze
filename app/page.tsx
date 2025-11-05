// app/page.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  FileSearch, 
  Target, 
  Sparkles, 
  CheckCircle, 
  ArrowRight,
  Zap,
  Shield,
  TrendingUp
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ResumeAI
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/ats-checker">
                <Button variant="ghost">ATS Checker</Button>
              </Link>
              <Link href="/resume-builder">
                <Button variant="ghost">Resume Builder</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
              <Zap className="w-4 h-4 mr-2" />
              AI-Powered Resume Optimization
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent leading-tight">
              Beat the ATS, Land Your Dream Job
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Optimize your resume for Applicant Tracking Systems with AI. Get instant feedback, 
              improve your ATS score, and create job-specific resumes that get noticed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ats-checker">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8">
                  Check ATS Score
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/resume-builder">
                <Button size="lg" variant="outline" className="border-2">
                  Build Optimized Resume
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose ResumeAI?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Powerful features to help you create resumes that pass ATS systems and impress recruiters
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <FileSearch className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">ATS Score Analysis</h3>
                <p className="text-gray-600">
                  Get instant feedback on your resume's ATS compatibility with detailed scoring 
                  across formatting, keywords, content, and structure.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Job-Specific Optimization</h3>
                <p className="text-gray-600">
                  Tailor your resume for specific job descriptions. Our AI analyzes the job posting 
                  and suggests targeted improvements.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">AI-Powered Suggestions</h3>
                <p className="text-gray-600">
                  Receive intelligent recommendations to improve keywords, action verbs, 
                  and quantifiable achievements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600">
              Three simple steps to optimize your resume
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-3">Upload Your Resume</h3>
                <p className="text-gray-600">
                  Upload your existing resume in PDF, DOCX, or TXT format. We'll parse and analyze it instantly.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-3">Get AI Analysis</h3>
                <p className="text-gray-600">
                  Receive detailed ATS score, keyword analysis, and specific recommendations for improvement.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-3">Optimize & Download</h3>
                <p className="text-gray-600">
                  Apply suggestions, optimize for specific jobs, and download your improved ATS-friendly resume.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">75%</div>
              <div className="text-blue-100">of resumes rejected by ATS</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">+35%</div>
              <div className="text-blue-100">average ATS score improvement</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">90%</div>
              <div className="text-blue-100">companies use ATS systems</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Don't Let ATS Systems Hold You Back
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Beat the Bots</h4>
                    <p className="text-gray-600">Optimize your resume to pass ATS screening and reach human recruiters</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Job-Specific Keywords</h4>
                    <p className="text-gray-600">Automatically match keywords from job descriptions to increase relevance</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Professional Formatting</h4>
                    <p className="text-gray-600">Ensure your resume format is ATS-friendly and professionally structured</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Instant Feedback</h4>
                    <p className="text-gray-600">Get real-time suggestions as you build and optimize your resume</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-2">
                <CardContent className="pt-6 text-center">
                  <Shield className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-1">100%</div>
                  <div className="text-sm text-gray-600">Secure & Private</div>
                </CardContent>
              </Card>
              <Card className="border-2">
                <CardContent className="pt-6 text-center">
                  <TrendingUp className="w-12 h-12 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-1">Fast</div>
                  <div className="text-sm text-gray-600">Instant Results</div>
                </CardContent>
              </Card>
              <Card className="border-2 col-span-2">
                <CardContent className="pt-6 text-center">
                  <Sparkles className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-1">AI-Powered</div>
                  <div className="text-sm text-gray-600">Latest Gemini Technology</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Optimize Your Resume?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start improving your ATS score today and increase your chances of landing interviews
          </p>
          <Link href="/ats-checker">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12">
              Get Started Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p>&copy; 2025 ResumeAI. Built with Next.js and Gemini AI.</p>
        </div>
      </footer>
    </div>
  );
}