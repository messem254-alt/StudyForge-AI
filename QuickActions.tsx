import React, { useState } from 'react';
import { BookOpen, FileText, HelpCircle, Calendar, Sparkles, ArrowRight, Clock, Layers } from 'lucide-react';
import { ActionType } from '../../types';
import { Button } from '../ui/Button';

interface QuickActionsProps {
  onTriggerAction: (action: ActionType, params?: any) => void;
  isLoading: boolean;
  disabled: boolean;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  onTriggerAction,
  isLoading,
  disabled,
}) => {
  // Explain Topic params
  const [topicName, setTopicName] = useState('');
  const [explanationLevel, setExplanationLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');

  // Quiz params
  const [quizDifficulty, setQuizDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [questionCount, setQuestionCount] = useState<number>(10);

  // Study Plan params
  const [subjects, setSubjects] = useState('');
  const [prioritySubject, setPrioritySubject] = useState('');
  const [examDate, setExamDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14); // Default 2 weeks from now
    return d.toISOString().split('T')[0];
  });
  const [dailyHours, setDailyHours] = useState<number>(3);

  const handleExecute = (action: ActionType) => {
    if (action === 'explain') {
      onTriggerAction('explain', { topic: topicName, explanationLevel });
    } else if (action === 'study-plan') {
      onTriggerAction('study-plan', { examDate, dailyHours, subjects, prioritySubject });
    } else if (action === 'quiz') {
      onTriggerAction('quiz', { difficulty: quizDifficulty, questionCount });
    } else {
      onTriggerAction(action);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          AI Study Tool Generator
        </h3>
        {disabled && (
          <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
            Paste notes or upload a PDF above first
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Action 1: Explain Topic */}
        <div
          className={`p-5 rounded-2xl border transition-all ${
            disabled
              ? 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-md'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 shadow-xs">
            <BookOpen className="w-5 h-5" />
          </div>
          <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base">
            AI Topic Explainer
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Explains topics at beginner, intermediate, or advanced depth with real-life examples.
          </p>

          <div className="mt-3 space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Explanation Depth</label>
              <div className="flex items-center gap-1">
                {(['Beginner', 'Intermediate', 'Advanced'] as const).map(lvl => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setExplanationLevel(lvl)}
                    disabled={disabled}
                    className={`flex-1 py-1 rounded text-[10px] font-semibold transition-colors cursor-pointer text-center ${
                      explanationLevel === lvl
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <Button
              variant="primary"
              size="sm"
              className="w-full mt-1"
              disabled={disabled || isLoading}
              isLoading={isLoading}
              onClick={() => handleExecute('explain')}
            >
              Explain Concept
            </Button>
          </div>
        </div>

        {/* Action 2: Summarize Notes */}
        <div
          onClick={() => !disabled && !isLoading && handleExecute('summarize')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer group ${
            disabled
              ? 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-md hover:-translate-y-0.5'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-xs">
            <FileText className="w-5 h-5" />
          </div>
          <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            Notes Summarizer
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Extracts high-level summary, key definitions, formulas, and revision bullet points.
          </p>
          <div className="mt-6 flex items-center text-xs font-semibold text-indigo-600 dark:text-indigo-400 gap-1 group-hover:translate-x-1 transition-transform">
            <span>Summarize Notes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Action 3: Quiz Generator */}
        <div
          className={`p-5 rounded-2xl border transition-all ${
            disabled
              ? 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-md'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 shadow-xs">
            <HelpCircle className="w-5 h-5" />
          </div>
          <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base">
            Quiz Generator
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Generate 5 to 20 multiple-choice questions with answers & explanations.
          </p>

          <div className="mt-3 space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Questions</label>
                <select
                  value={questionCount}
                  onChange={e => setQuestionCount(Number(e.target.value))}
                  disabled={disabled}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 text-xs text-slate-900 dark:text-white"
                >
                  <option value={5}>5 Questions</option>
                  <option value={10}>10 Questions</option>
                  <option value={15}>15 Questions</option>
                  <option value={20}>20 Questions</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Difficulty</label>
                <select
                  value={quizDifficulty}
                  onChange={e => setQuizDifficulty(e.target.value as any)}
                  disabled={disabled}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 text-xs text-slate-900 dark:text-white"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <Button
              variant="primary"
              size="sm"
              className="w-full mt-1"
              disabled={disabled || isLoading}
              isLoading={isLoading}
              onClick={() => handleExecute('quiz')}
            >
              Generate Quiz
            </Button>
          </div>
        </div>

        {/* Action 4: Study Planner */}
        <div
          className={`p-5 rounded-2xl border transition-all ${
            disabled
              ? 'bg-slate-100/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-md'
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 shadow-xs">
            <Calendar className="w-5 h-5" />
          </div>
          <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base">
            Study Planner
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            Generate personalized schedules, revision days, and practice milestones.
          </p>

          <div className="mt-3 space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Exam Date</label>
                <input
                  type="date"
                  value={examDate}
                  onChange={e => setExamDate(e.target.value)}
                  disabled={disabled}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Daily Hours</label>
                <select
                  value={dailyHours}
                  onChange={e => setDailyHours(Number(e.target.value))}
                  disabled={disabled}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-1 text-xs text-slate-900 dark:text-white"
                >
                  <option value={1}>1 Hr/day</option>
                  <option value={2}>2 Hrs/day</option>
                  <option value={3}>3 Hrs/day</option>
                  <option value={4}>4 Hrs/day</option>
                  <option value={6}>6 Hrs/day</option>
                </select>
              </div>
            </div>

            <Button
              variant="primary"
              size="sm"
              className="w-full mt-1"
              disabled={disabled || isLoading}
              isLoading={isLoading}
              onClick={() => handleExecute('study-plan')}
            >
              Build Study Plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
