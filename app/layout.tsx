// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ResumeAI - ATS Resume Optimizer',
  description: 'Optimize your resume for ATS systems with AI. Get instant feedback and create job-specific resumes that get noticed.',
  keywords: 'resume optimizer, ATS checker, resume builder, AI resume, job application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}