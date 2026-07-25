import React from 'react';
import { ExplainTopicResult } from '../../types';
import { ResponseCard } from './ResponseCard';
import { formatExplanationAsMarkdown } from '../../utils/exportUtils';
import { Lightbulb, CheckCircle2, AlertTriangle, Zap, BookOpen } from 'lucide-react';

interface ExplainTopicViewProps {
  data: ExplainTopicResult;
  onRegenerate?: () => void;
  onAskFollowUp?: (text: string) => void;
  onToast?: (title: string, message?: string, type?: 'success' | 'error' | 'info') => void;
  isRegenerating?: boolean;
}

export const ExplainTopicView: React.FC<ExplainTopicViewProps> = ({
  data,
  onRegenerate,
  onAskFollowUp,
  onToast,
  isRegenerating,
}) => {
  const markdown = formatExplanationAsMarkdown(data);

  return (
    <ResponseCard
      title={`Explained: ${data.topic}`}
      badgeText="Topic Explanation"
      markdownContent={markdown}
      onRegenerate={onRegenerate}
      onAskFollowUp={onAskFollowUp}
      onToast={onToast}
      isRegenerating={isRegenerating}
    >
      <div className="space-y-6">
        {/* Simple Explanation */}
        <div className="bg-slate-50 dark:bg-slate-850/60 rounded-xl p-5 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-400 font-heading font-semibold text-base">
            <BookOpen className="w-5 h-5" />
            <h4>Simple Explanation</h4>
          </div>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            {data.simpleExplanation}
          </p>
        </div>

        {/* Real-Life Example */}
        <div className="bg-amber-50/70 dark:bg-amber-950/30 rounded-xl p-5 border border-amber-200/70 dark:border-amber-900/50">
          <div className="flex items-center gap-2 mb-2 text-amber-700 dark:text-amber-300 font-heading font-semibold text-base">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0" />
            <h4>Real-Life Example & Analogy</h4>
          </div>
          <p className="text-amber-950 dark:text-amber-100/90 leading-relaxed text-sm sm:text-base">
            {data.realLifeExample}
          </p>
        </div>

        {/* Two-Column Grid for Key Points & Common Mistakes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Key Points */}
          <div className="bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl p-5 border border-indigo-100 dark:border-indigo-900/40">
            <div className="flex items-center gap-2 mb-3 text-indigo-700 dark:text-indigo-300 font-heading font-semibold text-sm uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Key Points
            </div>
            <ul className="space-y-2.5">
              {data.keyPoints?.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-2" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Common Mistakes */}
          <div className="bg-rose-50/50 dark:bg-rose-950/20 rounded-xl p-5 border border-rose-100 dark:border-rose-900/40">
            <div className="flex items-center gap-2 mb-3 text-rose-700 dark:text-rose-300 font-heading font-semibold text-sm uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-rose-500" />
              Common Mistakes
            </div>
            <ul className="space-y-2.5">
              {data.commonMistakes?.map((mistake, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                  <span className="leading-relaxed">{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quick Revision Tips */}
        <div className="bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl p-5 border border-emerald-100 dark:border-emerald-900/40">
          <div className="flex items-center gap-2 mb-3 text-emerald-700 dark:text-emerald-300 font-heading font-semibold text-sm uppercase tracking-wider">
            <Zap className="w-4 h-4 text-emerald-500" />
            Quick Revision Tips
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {data.quickRevisionTips?.map((tip, idx) => (
              <div key={idx} className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-lg border border-emerald-200/60 dark:border-emerald-800/60 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 mr-1.5">#{idx + 1}</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </ResponseCard>
  );
};
