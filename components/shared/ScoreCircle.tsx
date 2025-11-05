// components/shared/ScoreCircle.tsx
'use client';

import { useEffect, useState } from 'react';
import { getScoreColor } from '@/lib/utils';

interface ScoreCircleProps {
  score: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  label?: string;
  animate?: boolean;
}

const sizeMap = {
  sm: { width: 80, stroke: 6, fontSize: 'text-lg' },
  md: { width: 120, stroke: 8, fontSize: 'text-2xl' },
  lg: { width: 160, stroke: 10, fontSize: 'text-4xl' },
  xl: { width: 200, stroke: 12, fontSize: 'text-5xl' }
};

export default function ScoreCircle({
  score,
  size = 'lg',
  showLabel = true,
  label = 'ATS Score',
  animate = true
}: ScoreCircleProps) {
  const [displayScore, setDisplayScore] = useState(animate ? 0 : score);
  const { width, stroke, fontSize } = sizeMap[size];
  const radius = (width - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const scoreColor = getScoreColor(score);

  useEffect(() => {
    if (!animate) return;

    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score, animate]);

  const offset = circumference - (displayScore / 100) * circumference;

  // Color gradient based on score
  const getStrokeColor = () => {
    if (score >= 80) return 'stroke-green-600';
    if (score >= 60) return 'stroke-yellow-500';
    if (score >= 40) return 'stroke-orange-500';
    return 'stroke-red-500';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative inline-flex items-center justify-center">
        <svg width={width} height={width} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            className="stroke-gray-200"
            strokeWidth={stroke}
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            className={`${getStrokeColor()} transition-all duration-1000 ease-out`}
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className={`font-bold ${fontSize} ${scoreColor}`}>
              {displayScore}
            </div>
            {size !== 'sm' && (
              <div className="text-xs text-gray-500">out of 100</div>
            )}
          </div>
        </div>
      </div>
      {showLabel && (
        <p className="mt-4 text-sm font-medium text-gray-700">{label}</p>
      )}
    </div>
  );
}