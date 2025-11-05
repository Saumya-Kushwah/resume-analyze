// components/ats-checker/IssuesList.tsx
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, AlertTriangle, Lightbulb, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { Issue } from '@/types';

interface IssuesListProps {
  criticalIssues: Issue[];
  warnings: Issue[];
  suggestions: Issue[];
}

export default function IssuesList({ criticalIssues, warnings, suggestions }: IssuesListProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const IssueItem = ({ issue, index, type }: { issue: Issue; index: number; type: string }) => {
    const id = `${type}-${index}`;
    const isExpanded = expandedItems.has(id);
    
    const getIcon = () => {
      if (type === 'critical') return <AlertCircle className="w-5 h-5 text-red-600" />;
      if (type === 'warning') return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      return <Lightbulb className="w-5 h-5 text-blue-600" />;
    };

    const getImpactBadge = () => {
      const variants = {
        high: 'bg-red-100 text-red-800 hover:bg-red-100',
        medium: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
        low: 'bg-blue-100 text-blue-800 hover:bg-blue-100'
      };
      return (
        <Badge className={variants[issue.impact]}>
          {issue.impact} impact
        </Badge>
      );
    };

    return (
      <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
        <div
          className="flex items-start justify-between cursor-pointer"
          onClick={() => toggleItem(id)}
        >
          <div className="flex items-start space-x-3 flex-1">
            {getIcon()}
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1 flex-wrap">
                <h4 className="font-semibold text-gray-900">{issue.title}</h4>
                {getImpactBadge()}
              </div>
              <p className="text-sm text-gray-600">{issue.description}</p>
            </div>
          </div>
          <button 
            className="ml-2 flex-shrink-0 p-1 hover:bg-gray-200 rounded transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              toggleItem(id);
            }}
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>
        
        {isExpanded && (
          <div className="mt-4 ml-8 p-4 bg-blue-50 rounded-lg border border-blue-200 animate-slide-up">
            <p className="text-sm font-semibold text-blue-900 mb-2">💡 How to fix:</p>
            <p className="text-sm text-blue-800 leading-relaxed">{issue.howToFix}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Critical Issues */}
      {criticalIssues.length > 0 && (
        <Card className="border-2 border-red-200">
          <CardHeader className="bg-red-50">
            <CardTitle className="flex items-center space-x-2 text-red-800">
              <AlertCircle className="w-5 h-5" />
              <span>Critical Issues ({criticalIssues.length})</span>
            </CardTitle>
            <p className="text-sm text-red-600 mt-1">These issues may prevent your resume from passing ATS</p>
          </CardHeader>
          <CardContent className="pt-6 space-y-3">
            {criticalIssues.map((issue, index) => (
              <IssueItem key={index} issue={issue} index={index} type="critical" />
            ))}
          </CardContent>
        </Card>
      )}

      {/* Warnings */}
      {warnings.length > 0 && (
        <Card className="border-2 border-yellow-200">
          <CardHeader className="bg-yellow-50">
            <CardTitle className="flex items-center space-x-2 text-yellow-800">
              <AlertTriangle className="w-5 h-5" />
              <span>Warnings ({warnings.length})</span>
            </CardTitle>
            <p className="text-sm text-yellow-600 mt-1">These issues could reduce your ATS score</p>
          </CardHeader>
          <CardContent className="pt-6 space-y-3">
            {warnings.map((issue, index) => (
              <IssueItem key={index} issue={issue} index={index} type="warning" />
            ))}
          </CardContent>
        </Card>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <Card className="border-2 border-blue-200">
          <CardHeader className="bg-blue-50">
            <CardTitle className="flex items-center space-x-2 text-blue-800">
              <Lightbulb className="w-5 h-5" />
              <span>Suggestions ({suggestions.length})</span>
            </CardTitle>
            <p className="text-sm text-blue-600 mt-1">Improvements to boost your ATS score</p>
          </CardHeader>
          <CardContent className="pt-6 space-y-3">
            {suggestions.map((issue, index) => (
              <IssueItem key={index} issue={issue} index={index} type="suggestion" />
            ))}
          </CardContent>
        </Card>
      )}

      {/* No Issues */}
      {criticalIssues.length === 0 && warnings.length === 0 && suggestions.length === 0 && (
        <Card className="border-2 border-green-200">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Great job! No issues found.
            </h3>
            <p className="text-gray-600">
              Your resume looks good. Check the category breakdown for more details.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}