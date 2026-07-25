import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Download, RefreshCw, MessageSquarePlus, Sparkles, FileText, FileCode } from 'lucide-react';
import { Button } from '../ui/Button';
import { copyToClipboard, downloadTextFile, downloadPdfDocument } from '../../utils/exportUtils';

interface ResponseCardProps {
  title: string;
  badgeText?: string;
  markdownContent: string;
  children: React.ReactNode;
  onRegenerate?: () => void;
  onAskFollowUp?: (topicContext: string) => void;
  onToast?: (title: string, message?: string, type?: 'success' | 'error' | 'info') => void;
  isRegenerating?: boolean;
}

export const ResponseCard: React.FC<ResponseCardProps> = ({
  title,
  badgeText = 'AI Result',
  markdownContent,
  children,
  onRegenerate,
  onAskFollowUp,
  onToast,
  isRegenerating = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(markdownContent);
    if (success) {
      setCopied(true);
      onToast?.('Copied to Clipboard!', 'Response formatted as Markdown', 'success');
      setTimeout(() => setCopied(false), 2000);
    } else {
      onToast?.('Copy Failed', 'Unable to copy to clipboard', 'error');
    }
  };

  const handleDownloadPdf = () => {
    try {
      setIsGeneratingPdf(true);
      const safeTitle = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const filename = `studyforge-${safeTitle}.pdf`;
      downloadPdfDocument(filename, title, badgeText, markdownContent);
      onToast?.('PDF Downloaded!', `Saved offline study guide as ${filename}`, 'success');
    } catch (err: any) {
      console.error('Failed to generate PDF:', err);
      onToast?.('PDF Generation Failed', 'Unable to build PDF document', 'error');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadMarkdown = () => {
    const safeTitle = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadTextFile(`studyforge-${safeTitle}.md`, markdownContent, 'text/markdown');
    onToast?.('Downloaded Markdown', `Saved as studyforge-${safeTitle}.md`, 'success');
  };

  const handleAskFollowUp = () => {
    if (onAskFollowUp) {
      onAskFollowUp(`Follow up regarding: ${title}\n\nContent Summary:\n${markdownContent.slice(0, 500)}...`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-white/40 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xl shadow-slate-200/40 dark:shadow-none p-6 space-y-6 relative overflow-hidden"
    >
      {/* Subtle glowing glass background highlight */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/60 dark:border-slate-800/80 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50/90 dark:bg-indigo-950/90 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 border border-indigo-200/60 dark:border-indigo-800/60 shadow-sm backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100/80 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/50 backdrop-blur-sm">
                {badgeText}
              </span>
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mt-1">
              {title}
            </h3>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleDownloadPdf}
            isLoading={isGeneratingPdf}
            icon={<FileText className="w-3.5 h-3.5 text-white" />}
            title="Download formatted PDF document for offline study"
          >
            Download PDF
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadMarkdown}
            icon={<FileCode className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />}
            title="Download raw Markdown file"
          >
            Markdown
          </Button>

          {onRegenerate && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onRegenerate}
              isLoading={isRegenerating}
              icon={<RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />}
            >
              Regenerate
            </Button>
          )}

          {onAskFollowUp && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleAskFollowUp}
              icon={<MessageSquarePlus className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
            >
              Ask Follow-up
            </Button>
          )}
        </div>
      </div>

      {/* Main Content Body */}
      <div className="text-slate-800 dark:text-slate-200 relative z-10">
        {children}
      </div>
    </motion.div>
  );
};
