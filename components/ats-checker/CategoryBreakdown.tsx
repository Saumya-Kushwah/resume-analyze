// components/ats-checker/CategoryBreakdown.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { getScoreColor } from '@/lib/utils';
import { FileText, Tag, BookOpen, Layout } from 'lucide-react';
import type { ATSScoreBreakdown } from '@/types';

interface CategoryBreakdownProps {
  score: ATSScoreBreakdown;
}

export default function CategoryBreakdown({ score }: CategoryBreakdownProps) {
  const categories = [
    {
      key: 'formatting',
      title: 'Formatting',
      icon: Layout,
      score: score.categories.formatting.score,
      description: 'ATS-friendly format'
    },
    {
      key: 'keywords',
      title: 'Keywords',
      icon: Tag,
      score: score.categories.keywords.score,
      description: 'Relevant keywords'
    },
    {
      key: 'content',
      title: 'Content',
      icon: FileText,
      score: score.categories.content.score,
      description: 'Quality & impact'
    },
    {
      key: 'structure',
      title: 'Structure',
      icon: BookOpen,
      score: score.categories.structure.score,
      description: 'Organization'
    }
  ];

  const getScoreBadge = (categoryScore: number) => {
    if (categoryScore >= 80) return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Excellent</Badge>;
    if (categoryScore >= 60) return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Good</Badge>;
    if (categoryScore >= 40) return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Fair</Badge>;
    return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Needs Work</Badge>;
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {categories.map((category) => {
        const Icon = category.icon;
        return (
          <Card key={category.key} className="border-2 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
                {getScoreBadge(category.score)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-3xl font-bold ${getScoreColor(category.score)}`}>
                    {category.score}
                  </span>
                  <span className="text-sm text-gray-500">/ 100</span>
                </div>
                <Progress value={category.score} className="h-3" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}