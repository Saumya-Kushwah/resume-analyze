// components/resume-builder/JobDescriptionInput.tsx
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Building, MapPin } from 'lucide-react';

interface JobDescriptionInputProps {
  onSubmit: (data: {
    title: string;
    company: string;
    description: string;
  }) => void;
  isLoading?: boolean;
}

export default function JobDescriptionInput({
  onSubmit,
  isLoading = false
}: JobDescriptionInputProps) {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (description.trim() && description.length >= 50) {
      onSubmit({ title, company, description });
    }
  };

  const wordCount = description.trim().split(/\s+/).length;
  const charCount = description.length;
  const isValid = description.trim().length >= 50;

  return (
    <Card className="border-2">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Briefcase className="w-5 h-5 text-blue-600" />
          <span>Job Description</span>
        </CardTitle>
        <p className="text-sm text-gray-600">
          Paste the job description to optimize your resume for this specific role
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Job Title */}
        <div className="space-y-2">
          <Label htmlFor="job-title" className="flex items-center space-x-2">
            <Briefcase className="w-4 h-4" />
            <span>Job Title (Optional)</span>
          </Label>
          <Input
            id="job-title"
            placeholder="e.g., Senior Software Engineer"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {/* Company */}
        <div className="space-y-2">
          <Label htmlFor="company" className="flex items-center space-x-2">
            <Building className="w-4 h-4" />
            <span>Company (Optional)</span>
          </Label>
          <Input
            id="company"
            placeholder="e.g., Google, Microsoft, etc."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {/* Job Description */}
        <div className="space-y-2">
          <Label htmlFor="job-description">
            Job Description <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="job-description"
            placeholder="Paste the complete job description here, including requirements, responsibilities, and qualifications..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[300px] font-mono text-sm"
            disabled={isLoading}
          />
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4 text-gray-500">
              <span>{wordCount} words</span>
              <span>{charCount} characters</span>
            </div>
            {isValid ? (
              <Badge className="bg-green-100 text-green-800">
                Ready to analyze
              </Badge>
            ) : (
              <Badge variant="outline" className="text-gray-600">
                Minimum 50 characters required
              </Badge>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={!isValid || isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          size="lg"
        >
          {isLoading ? 'Analyzing...' : 'Optimize Resume for This Job'}
        </Button>

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-semibold text-blue-900 mb-2">💡 Pro Tips:</p>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>Include the full job posting for best results</li>
            <li>Make sure requirements and responsibilities are included</li>
            <li>The more details, the better the optimization</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}