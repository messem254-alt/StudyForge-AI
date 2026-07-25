import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Sparkles,
  BookOpen,
  FileText,
  ScrollText,
  Brain,
  CalendarCheck,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  Bot,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleTrySample = () => {
    navigate('/workspace?sample=true');
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/15 to-pink-500/10 dark:from-indigo-900/20 dark:via-purple-900/20 dark:to-pink-900/10 animate-pulse pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/15 dark:bg-indigo-500/25 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>AI Workspace for University Students</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] text-slate-900 dark:text-white"
              >
                Forge Better Learning with AI
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-body"
              >
                Upload PDFs, understand difficult topics, summarize notes, generate quizzes, and create personalized study plans—all powered by Google Gemini AI.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
              >
                <Link to="/workspace">
                  <Button size="lg" variant="primary" icon={<ArrowRight className="w-5 h-5" />}>
                    Open AI Workspace
                  </Button>
                </Link>

                <Button
                  size="lg"
                  variant="secondary"
                  onClick={handleTrySample}
                  icon={<Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
                >
                  ✨ Try Sample Study Material
                </Button>
              </motion.div>

              {/* Key Highlights Pill Row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium"
              >
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>No Login Required</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>PDF & Notes Parser</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Practice Quizzes & PDF Export</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: AI Learning Card Graphic with subtle floating animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.2 },
                scale: { duration: 0.5, delay: 0.2 },
                y: { repeat: Infinity, duration: 6, ease: "easeInOut" }
              }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl p-6 bg-gradient-to-tr from-indigo-900 via-indigo-950 to-slate-900 border border-indigo-700/50 shadow-2xl text-white space-y-6 overflow-hidden">
                {/* Decorative background grid */}
                <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

                {/* Card Header */}
                <div className="relative z-10 flex items-center justify-between pb-4 border-b border-indigo-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center border border-indigo-400/30">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-base text-white">Forge Assistant</h3>
                      <p className="text-xs text-indigo-300">Active University Tutor</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Live
                  </span>
                </div>

                {/* Sample Prompt / Output showcase */}
                <div className="relative z-10 space-y-3">
                  <div className="bg-indigo-900/60 p-3.5 rounded-2xl border border-indigo-700/40 text-xs text-indigo-100">
                    <span className="text-indigo-400 font-semibold block mb-1">Student Input:</span>
                    "Explain Hash Table Collision Resolution and generate a practice quiz."
                  </div>

                  <div className="bg-slate-900/90 p-4 rounded-2xl border border-indigo-500/30 text-xs space-y-2 text-slate-200">
                    <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Gemini AI Synthesis</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      💡 <strong>Chaining vs Open Addressing:</strong> Chaining uses linked lists per slot, whereas Open Addressing probes adjacent slots.
                    </p>
                    <div className="p-2 rounded bg-indigo-950/80 border border-indigo-800 text-[11px] text-indigo-200 flex items-center justify-between">
                      <span>Interactive Quiz & PDF Export</span>
                      <span className="text-emerald-400 font-bold">Ready</span>
                    </div>
                  </div>
                </div>

                {/* Floating badge stats */}
                <div className="relative z-10 pt-2 flex items-center justify-between text-xs text-indigo-300 border-t border-indigo-800/80">
                  <div className="flex items-center gap-1.5">
                    <Brain className="w-4 h-4 text-indigo-400" />
                    <span>Instant Topic Breakdown</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Zero Context Switching</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Everything You Need to Master University Courses
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Replace dozens of disconnected study tools with one powerful AI workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1: AI Topic Explainer */}
          <Link to="/workspace">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 group cursor-pointer h-full">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                AI Topic Explainer
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Explains complex concepts simply with real-world analogies, key points, common mistakes, and revision tips tailored to your level.
              </p>
              <div className="pt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Try Topic Explainer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>

          {/* Feature 2: PDF Assistant */}
          <Link to="/workspace">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 group cursor-pointer h-full">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                PDF Assistant
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Upload lecture slides or research PDFs. Drag & drop files to extract text and analyze content with page and file details.
              </p>
              <div className="pt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Try PDF Assistant</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>

          {/* Feature 3: Notes Summarizer */}
          <Link to="/workspace">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 group cursor-pointer h-full">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ScrollText className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                Notes Summarizer
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Paste raw study notes to generate structured summaries, key definitions, formulas, and quick revision bullet points.
              </p>
              <div className="pt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Try Notes Summarizer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>

          {/* Feature 4: Quiz Generator */}
          <Link to="/workspace">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 group cursor-pointer h-full">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                Quiz Generator
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Choose 5 to 20 multiple-choice questions with 4 options, difficulty badges, answer keys, explanations, and instant grading.
              </p>
              <div className="pt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Try Quiz Generator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>

          {/* Feature 5: Study Planner */}
          <Link to="/workspace">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 group cursor-pointer h-full">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                Study Planner
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Set exam dates, target hours, and priority subjects to build a day-by-day schedule with revision days and quiz milestones.
              </p>
              <div className="pt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Try Study Planner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>

          {/* Feature 6: Forge Assistant */}
          <Link to="/workspace">
            <div className="p-6 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 group cursor-pointer h-full">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-xl text-white">
                Forge Assistant
              </h3>
              <p className="text-sm text-indigo-100 leading-relaxed">
                Conversational AI tutor available 24/7 inside your workspace. Ask follow-up questions, request examples, or clarify tough points.
              </p>
              <div className="pt-2 text-xs font-semibold text-white/90 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>Chat with Forge Assistant</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-950 p-8 sm:p-12 text-white text-center space-y-6 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
              Ready to Upgrade Your Study Routine?
            </h2>
            <p className="text-indigo-200 text-sm sm:text-base leading-relaxed">
              Join university students learning faster and smarter with StudyForge AI.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/workspace">
                <Button size="lg" variant="primary" className="bg-white text-indigo-900 hover:bg-slate-100 shadow-lg" icon={<Sparkles className="w-5 h-5 text-indigo-600" />}>
                  Launch AI Workspace Now
                </Button>
              </Link>

              <Button
                size="lg"
                variant="outline"
                onClick={handleTrySample}
                className="border-indigo-400 text-white hover:bg-indigo-800/50"
              >
                ✨ Try Sample Study Material
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
