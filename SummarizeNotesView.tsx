import React from 'react';
import { SummarizeNotesResult } from '../../types';
import { ResponseCard } from './ResponseCard';
import { formatSummaryAsMarkdown } from '../../utils/exportUtils';
import { FileText, CheckCircle2, Bookmark, Binary, Zap } from 'lucide-react';

interface SummarizeNotesViewProps {
  data: SummarizeNotesResult;
  onRegenerate?: () => void;
  onAskFollowUp?: (text: string) => void;
  onToast?: (title: string, message?: string, type?: 'success' | 'error' | 'info') => void;
  isRegenerating?: boolean;
}

export const SummarizeNotesView: React.FC<SummarizeNotesViewProps> = ({
  data,
  onRegenerate,
  onAskFollowUp,
  onToast,
  isRegenerating,
}) => {
  const markdown = formatSummaryAsMarkdown(data);

  return (
    <ResponseCard
      title={`Summary: ${data.title}`}
      badgeText="Notes Summary"
      markdownContent={markdown}
      onRegenerate={onRegenerate}
      onAskFollowUp={onAskFollowUp}
      onToast={onToast}
      isRegenerating={isRegenerating}
    >
      <div className="space-y-6">
        {/* Executive Summary */}
        <div className="bg-slate-50 dark:bg-slate-850/60 rounded-xl p-5 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-2 text-indigo-600 dark:text-indigo-400 font-heading font-semibold text-base">
            <FileText className="w-5 h-5" />
            <h4>High-Level Summary</h4>
          </div>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            {data.summary}
          </p>
        </div>

        {/* Key Points */}
        <div className="bg-indigo-50/40 dark:bg-indigo-950/20 rounded-xl p-5 border border-indigo-100 dark:border-indigo-900/40">
          <div className="flex items-center gap-2 mb-3 text-indigo-700 dark:text-indigo-300 font-heading font-semibold text-sm uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Core Concepts & Key Takeaways
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.keyPoints?.map((point, idx) => (
              <div key={idx} className="bg-white/90 dark:bg-slate-900/90 p-3 rounded-lg border border-indigo-100 dark:border-indigo-800/60 text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/80 text-indigo-600 dark:text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Important Definitions */}
        {data.importantDefinitions && data.importantDefinitions.length > 0 && (
          <div className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-5 border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-3 text-slate-800 dark:text-slate-200 font-heading font-semibold text-sm uppercase tracking-wider">
              <Bookmark className="w-4 h-4 text-indigo-500" />
              Important Definitions
            </div>
            <div className="space-y-2.5">
              {data.importantDefinitions.map((def, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 p-3.5 rounded-lg border border-slate-200/80 dark:border-slate-700/80">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400 text-sm block sm:inline mr-2">
                    {def.term}:
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{def.definition}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Important Formulas */}
        {data.importantFormulas && data.importantFormulas.length > 0 && data.importantFormulas.some(f => f.formula !== 'N/A') && (
          <div className="bg-indigo-950 text-white rounded-xl p-5 shadow-inner">
            <div className="flex items-center gap-2 mb-3 text-indigo-300 font-heading font-semibold text-sm uppercase tracking-wider">
              <Binary className="w-4 h-4 text-indigo-400" />
              Important Formulas & Rules
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.importantFormulas.map((f, idx) => (
                <div key={idx} className="bg-indigo-900/60 p-3.5 rounded-lg border border-indigo-700/50">
                  <h5 className="font-semibold text-indigo-200 text-xs uppercase tracking-wide">{f.name}</h5>
                  <div className="my-1.5 font-mono text-sm bg-black/40 px-3 py-1.5 rounded text-indigo-300 font-bold overflow-x-auto">
                    {f.formula}
                  </div>
                  <p className="text-xs text-indigo-300/80">{f.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Final Revision Notes */}
        <div className="bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl p-5 border border-emerald-100 dark:border-emerald-900/40">
          <div className="flex items-center gap-2 mb-3 text-emerald-700 dark:text-emerald-300 font-heading font-semibold text-sm uppercase tracking-wider">
            <Zap className="w-4 h-4 text-emerald-500" />
            Final Revision Quick Notes
          </div>
          <ul className="space-y-2">
            {data.finalRevisionNotes?.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                <span className="leading-relaxed">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ResponseCard>
  );
};
