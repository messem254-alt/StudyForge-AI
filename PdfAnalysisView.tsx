import React from 'react';
import { DocumentContent, ActionType } from '../../types';
import { FileText, Sparkles, BookOpen, HelpCircle, Calendar, Trash2, Eye, EyeOff } from 'lucide-react';
import { Button } from '../ui/Button';

interface PdfAnalysisViewProps {
  document: DocumentContent;
  onSelectAction: (action: ActionType) => void;
  onClearDocument: () => void;
  isLoading: boolean;
}

export const PdfAnalysisView: React.FC<PdfAnalysisViewProps> = ({
  document,
  onSelectAction,
  onClearDocument,
  isLoading,
}) => {
  const [showPreview, setShowPreview] = React.useState(false);

  return (
    <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-white/90 dark:bg-slate-900/90 p-6 shadow-sm space-y-6">
      {/* Document Meta Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                Active Document
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {document.uploadDate}
              </span>
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mt-0.5 max-w-md truncate">
              {document.fileName}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {document.wordCount?.toLocaleString() || 0} words • ~{document.pageCount || 1} pages
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPreview(!showPreview)}
            icon={showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          >
            {showPreview ? 'Hide Text' : 'View Text'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearDocument}
            className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            icon={<Trash2 className="w-3.5 h-3.5" />}
          >
            Remove File
          </Button>
        </div>
      </div>

      {/* Text Preview Collapse */}
      {showPreview && (
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-xs font-mono max-h-48 overflow-y-auto leading-relaxed text-slate-700 dark:text-slate-300">
          <div className="text-[10px] uppercase font-bold text-slate-400 mb-2">Extracted Document Text:</div>
          {document.text.slice(0, 3000)}
          {document.text.length > 3000 && <span className="text-slate-400 italic">... [truncated for display]</span>}
        </div>
      )}

      {/* PDF Quick AI Actions Grid */}
      <div>
        <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          Choose an AI Action for this PDF
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Action 1: Summarize PDF */}
          <button
            onClick={() => onSelectAction('summarize')}
            disabled={isLoading}
            className="p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/40 dark:bg-indigo-950/30 hover:bg-indigo-100/60 dark:hover:bg-indigo-900/50 text-left transition-all hover:scale-[1.02] cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
              <FileText className="w-4 h-4" />
            </div>
            <h5 className="font-heading font-bold text-slate-900 dark:text-white text-sm">
              Summarize PDF
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Extract key takeaways, definitions, and revision notes.
            </p>
          </button>

          {/* Action 2: Explain Difficult Concepts */}
          <button
            onClick={() => onSelectAction('explain')}
            disabled={isLoading}
            className="p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/40 dark:bg-indigo-950/30 hover:bg-indigo-100/60 dark:hover:bg-indigo-900/50 text-left transition-all hover:scale-[1.02] cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
              <BookOpen className="w-4 h-4" />
            </div>
            <h5 className="font-heading font-bold text-slate-900 dark:text-white text-sm">
              Explain Concepts
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Simplifies complex topics with analogies & key rules.
            </p>
          </button>

          {/* Action 3: Generate Quiz from PDF */}
          <button
            onClick={() => onSelectAction('quiz')}
            disabled={isLoading}
            className="p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/40 dark:bg-indigo-950/30 hover:bg-indigo-100/60 dark:hover:bg-indigo-900/50 text-left transition-all hover:scale-[1.02] cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
              <HelpCircle className="w-4 h-4" />
            </div>
            <h5 className="font-heading font-bold text-slate-900 dark:text-white text-sm">
              Generate 10-MCQ Quiz
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Create a 10-question test with explanations & score.
            </p>
          </button>

          {/* Action 4: Create Study Plan from PDF */}
          <button
            onClick={() => onSelectAction('study-plan')}
            disabled={isLoading}
            className="p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/40 dark:bg-indigo-950/30 hover:bg-indigo-100/60 dark:hover:bg-indigo-900/50 text-left transition-all hover:scale-[1.02] cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center mb-2 shadow-sm group-hover:scale-110 transition-transform">
              <Calendar className="w-4 h-4" />
            </div>
            <h5 className="font-heading font-bold text-slate-900 dark:text-white text-sm">
              Create Study Plan
            </h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Build a day-by-day exam schedule based on this PDF.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};
