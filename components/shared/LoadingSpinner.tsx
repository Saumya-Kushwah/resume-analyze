// components/shared/LoadingSpinner.tsx
'use client';

import { Loader2, Sparkles, FileSearch, Zap } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  text?: string;
  subText?: string;
  fullScreen?: boolean;
  variant?: 'default' | 'ai' | 'analysis' | 'optimization';
}

export default function LoadingSpinner({
  size = 'md',
  text = 'Loading...',
  subText,
  fullScreen = false,
  variant = 'default'
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };

  const getIcon = () => {
    const iconSize = sizeClasses[size];
    
    switch (variant) {
      case 'ai':
        return <Sparkles className={`${iconSize} animate-pulse text-purple-600`} />;
      case 'analysis':
        return <FileSearch className={`${iconSize} animate-pulse text-blue-600`} />;
      case 'optimization':
        return <Zap className={`${iconSize} animate-pulse text-yellow-600`} />;
      default:
        return <Loader2 className={`${iconSize} animate-spin text-blue-600`} />;
    }
  };

  const content = (
    <div className="flex flex-col items-center justify-center space-y-4">
      {/* Spinner Container with Glow Effect */}
      <div className="relative">
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-full bg-blue-400 opacity-20 animate-ping" 
             style={{ animationDuration: '2s' }} />
        
        {/* Inner spinning border */}
        {variant === 'default' && (
          <div className={`absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 ${sizeClasses[size]} animate-spin`} 
               style={{ animationDuration: '0.8s' }} />
        )}
        
        {/* Icon */}
        <div className="relative flex items-center justify-center">
          {getIcon()}
        </div>
      </div>

      {/* Text Content */}
      <div className="text-center space-y-2 max-w-md">
        {text && (
          <p className={`${textSizeClasses[size]} text-gray-700 font-medium animate-pulse-soft`}>
            {text}
          </p>
        )}
        {subText && (
          <p className="text-sm text-gray-500">
            {subText}
          </p>
        )}
      </div>

      {/* Progress Dots */}
      <div className="flex space-x-2">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" 
             style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" 
             style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" 
             style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-gray-100">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      {content}
    </div>
  );
}

// Preset Loading Components
export function AILoadingSpinner({ text = 'AI is analyzing...', subText }: { text?: string; subText?: string }) {
  return (
    <LoadingSpinner 
      variant="ai" 
      size="lg" 
      text={text}
      subText={subText || 'This may take a few seconds'}
    />
  );
}

export function AnalysisLoadingSpinner({ text = 'Analyzing your resume...', subText }: { text?: string; subText?: string }) {
  return (
    <LoadingSpinner 
      variant="analysis" 
      size="lg" 
      text={text}
      subText={subText || 'Checking ATS compatibility'}
    />
  );
}

export function OptimizationLoadingSpinner({ text = 'Optimizing for job match...', subText }: { text?: string; subText?: string }) {
  return (
    <LoadingSpinner 
      variant="optimization" 
      size="lg" 
      text={text}
      subText={subText || 'Generating smart suggestions'}
    />
  );
}

export function FullScreenLoader({ text = 'Please wait...', subText }: { text?: string; subText?: string }) {
  return (
    <LoadingSpinner 
      variant="default" 
      size="xl" 
      text={text}
      subText={subText}
      fullScreen
    />
  );
}