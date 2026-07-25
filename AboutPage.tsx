import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, GraduationCap, ShieldCheck, Cpu, Code2, Layers, CheckCircle2, Heart } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Page Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>About StudyForge AI</span>
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
          Empowering University Students with Intelligent AI
        </h1>
        <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-body">
          StudyForge AI solves the problem of students switching between multiple websites for studying by unifying topic explanation, PDF analysis, note summarization, quiz generation, and personalized study planning inside one AI workspace.
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
            Our Mission
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            To make high-level university education accessible, engaging, and stress-free. By harnessing Google's Gemini AI, StudyForge AI breaks down dense textbooks, long research papers, and complex lectures into clear, memorable insights.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
            Private & Student-First
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Everything in StudyForge AI runs seamlessly in your workspace. We process study materials, extract PDF text, and generate structured responses without storing personal account credentials or forcing complex authentication walls.
          </p>
        </div>
      </div>

      {/* Tech Stack Details */}
      <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
              Technologies Used
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Modern full-stack architecture built for speed, responsiveness, and accuracy
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 dark:text-white">Google Gemini 3.6 Flash</span>
              <Badge variant="indigo">AI Engine</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Provides state-of-the-art text generation, structured JSON synthesis, and conversational tutoring via server-side SDK endpoints.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 dark:text-white">React 19 & TypeScript</span>
              <Badge variant="emerald">Frontend</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Provides modular, type-safe interactive components, responsive state management, and fluid UI updates.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 dark:text-white">Tailwind CSS & Motion</span>
              <Badge variant="amber">Design & Motion</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Crafts clean glassmorphic panels, typography hierarchy (Plus Jakarta Sans & Inter), and subtle animated transitions.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 dark:text-white">Express & Vite Server</span>
              <Badge variant="slate">Backend Proxy</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Securely proxies Gemini API requests server-side without exposing API keys to the browser bundle.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 dark:text-white">PDF.js Text Parser</span>
              <Badge variant="rose">Document OCR</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Extracts text from multi-page PDFs directly in the browser for instant AI analysis.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-900 dark:text-white">Lucide Icons</span>
              <Badge variant="indigo">Icons</Badge>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Pixel-perfect vector icon set enhancing accessibility and UI scannability.
            </p>
          </div>
        </div>
      </div>

      {/* App Version & Developer Info */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <div>
            <span className="font-bold text-slate-900 dark:text-white text-sm block">StudyForge AI v1.0.0</span>
            <span className="text-slate-500 dark:text-slate-400">Developed with Google DeepMind Gemini Platform</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="emerald">Production Ready</Badge>
          <Badge variant="slate">Build 2026.07</Badge>
        </div>
      </div>
    </div>
  );
};
