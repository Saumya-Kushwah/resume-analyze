// components/ats-checker/KeywordAnalysis.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Tag, TrendingUp, AlertCircle } from 'lucide-react';
import { useState } from 'react';

interface KeywordAnalysisProps {
  found: string[];
  missing: string[];
}

export default function KeywordAnalysis({ found, missing }: KeywordAnalysisProps) {
  const [showAllFound, setShowAllFound] = useState(false);
  const [showAllMissing, setShowAllMissing] = useState(false);

  const foundToShow = showAllFound ? found : found.slice(0, 15);
  const missingToShow = showAllMissing ? missing : missing.slice(0, 15);

  const totalKeywords = found.length + missing.length;
  const matchPercentage = totalKeywords > 0 
    ? Math.round((found.length / totalKeywords) * 100) 
    : 0;

  const getMatchStatus = () => {
    if (matchPercentage >= 80) return { text: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (matchPercentage >= 60) return { text: 'Good', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (matchPercentage >= 40) return { text: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { text: 'Needs Work', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const matchStatus = getMatchStatus();

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      {totalKeywords > 0 && (
        <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-1">Keyword Match Rate</h3>
                <div className="flex items-baseline space-x-2">
                  <span className={`text-4xl font-bold ${matchStatus.color}`}>
                    {matchPercentage}%
                  </span>
                  <span className="text-sm text-gray-500">
                    ({found.length} of {totalKeywords})
                  </span>
                </div>
              </div>
              <div className={`px-4 py-2 rounded-lg ${matchStatus.bg}`}>
                <div className="flex items-center space-x-2">
                  <TrendingUp className={`w-5 h-5 ${matchStatus.color}`} />
                  <span className={`font-semibold ${matchStatus.color}`}>
                    {matchStatus.text}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Keywords Found */}
        <Card className="border-2 border-green-200">
          <CardHeader className="bg-green-50">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-green-800">
                <CheckCircle className="w-5 h-5" />
                <span>Keywords Found</span>
              </div>
              <Badge className="bg-green-600 text-white hover:bg-green-600">
                {found.length}
              </Badge>
            </CardTitle>
            <p className="text-sm text-green-600 mt-1">
              These keywords were detected in your resume
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            {found.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {foundToShow.map((keyword, index) => (
                    <Badge
                      key={index}
                      className="bg-green-100 text-green-800 hover:bg-green-200 transition-colors"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {keyword}
                    </Badge>
                  ))}
                </div>
                
                {found.length > 15 && (
                  <button
                    onClick={() => setShowAllFound(!showAllFound)}
                    className="text-sm text-green-700 hover:text-green-900 font-medium hover:underline"
                  >
                    {showAllFound ? '← Show less' : `+ Show ${found.length - 15} more`}
                  </button>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No keywords detected yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Keywords Missing */}
        <Card className="border-2 border-red-200">
          <CardHeader className="bg-red-50">
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-red-800">
                <XCircle className="w-5 h-5" />
                <span>Keywords Missing</span>
              </div>
              <Badge className="bg-red-600 text-white hover:bg-red-600">
                {missing.length}
              </Badge>
            </CardTitle>
            <p className="text-sm text-red-600 mt-1">
              Consider adding these keywords if relevant to your experience
            </p>
          </CardHeader>
          <CardContent className="pt-6">
            {missing.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {missingToShow.map((keyword, index) => (
                    <Badge
                      key={index}
                      className="bg-red-100 text-red-800 hover:bg-red-200 transition-colors"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {keyword}
                    </Badge>
                  ))}
                </div>
                
                {missing.length > 15 && (
                  <button
                    onClick={() => setShowAllMissing(!showAllMissing)}
                    className="text-sm text-red-700 hover:text-red-900 font-medium hover:underline"
                  >
                    {showAllMissing ? '← Show less' : `+ Show ${missing.length - 15} more`}
                  </button>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">No missing keywords identified</p>
                <p className="text-xs text-gray-400 mt-1">Great job!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tips Section */}
      {missing.length > 0 && (
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-blue-900 mb-2">💡 Pro Tips for Adding Keywords</h4>
                <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                  <li>Only add keywords that truly reflect your experience and skills</li>
                  <li>Integrate keywords naturally into your job descriptions and achievements</li>
                  <li>Use both the full term and acronym (e.g., "Search Engine Optimization (SEO)")</li>
                  <li>Add relevant keywords to your skills section if applicable</li>
                  <li>Don't keyword stuff - ATS systems can detect this</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Success Message */}
      {found.length > 0 && missing.length === 0 && (
        <Card className="border-2 border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-green-900">Excellent Keyword Coverage!</h4>
                <p className="text-sm text-green-700 mt-1">
                  Your resume contains all the important keywords. Keep up the great work!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}