import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  Trash2,
  Eye,
  Copy,
  Download,
  Check,
  Sparkles,
  FileText,
  HelpCircle,
  Calendar,
  Filter,
  ArrowUpDown,
  Clock,
  ArrowRight,
  FileCode,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { CardSkeleton } from '../components/ui/Skeleton';
import { ToastContainer, ToastMessage } from '../components/ui/Toast';
import {
  getHistory,
  deleteHistory,
  searchHistory,
  HistoryItem,
} from '../services/firebaseService';
import {
  copyToClipboard,
  downloadPdfDocument,
  formatHistoryItemAsMarkdown,
} from '../utils/exportUtils';
import { ExplainTopicView } from '../components/workspace/ExplainTopicView';
import { SummarizeNotesView } from '../components/workspace/SummarizeNotesView';
import { QuizView } from '../components/workspace/QuizView';
import { StudyPlanView } from '../components/workspace/StudyPlanView';

const FILTER_CHIPS = [
  'All',
  'Explain Topic',
  'Summary',
  'Quiz',
  'Study Plan',
  'PDF Analysis',
] as const;

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Search, Filter, Sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  // Modals & Action States
  const [activeViewItem, setActiveViewItem] = useState<HistoryItem | null>(null);
  const [deleteTargetItem, setDeleteTargetItem] = useState<HistoryItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadingPdfId, setDownloadingPdfId] = useState<string | null>(null);

  // Fetch History from Firestore on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setIsLoading(true);
    try {
      const items = await getHistory();
      setHistoryItems(items);
    } catch (err) {
      console.error('Failed to load history:', err);
      addToast('Error Loading History', 'Unable to fetch records from Firestore', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const addToast = (title: string, message?: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Filter & Search calculation
  const displayedItems = useMemo(() => {
    return searchHistory(historyItems, searchQuery, selectedFilter, sortOrder);
  }, [historyItems, searchQuery, selectedFilter, sortOrder]);

  // Copy Markdown response
  const handleCopy = async (item: HistoryItem) => {
    const markdown = formatHistoryItemAsMarkdown(item);
    const success = await copyToClipboard(markdown);
    if (success) {
      setCopiedId(item.id);
      addToast('Copied to Clipboard!', 'Study response copied as Markdown', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    } else {
      addToast('Copy Failed', 'Unable to copy text to clipboard', 'error');
    }
  };

  // Download PDF document
  const handleDownloadPdf = (item: HistoryItem) => {
    try {
      setDownloadingPdfId(item.id);
      const markdown = formatHistoryItemAsMarkdown(item);
      const safeTitle = (item.title || 'study-notes').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const filename = `studyforge-${safeTitle}.pdf`;
      downloadPdfDocument(filename, item.title || 'StudyForge AI Notes', item.actionType, markdown);
      addToast('PDF Downloaded!', `Exported offline document: ${filename}`, 'success');
    } catch (err) {
      console.error('PDF download error:', err);
      addToast('PDF Generation Failed', 'Could not compile PDF document', 'error');
    } finally {
      setDownloadingPdfId(null);
    }
  };

  // Delete item handler
  const confirmDelete = async () => {
    if (!deleteTargetItem) return;
    setIsDeleting(true);
    try {
      const res = await deleteHistory(deleteTargetItem.id);
      if (res.success) {
        setHistoryItems(prev => prev.filter(i => i.id !== deleteTargetItem.id));
        addToast('Deleted Record', `Removed "${deleteTargetItem.title}" from history`, 'success');
        if (activeViewItem?.id === deleteTargetItem.id) {
          setActiveViewItem(null);
        }
      } else {
        addToast('Delete Failed', res.error || 'Could not delete item from Firestore', 'error');
      }
    } catch (err: any) {
      addToast('Delete Error', err.message || 'Failed to remove history record', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteTargetItem(null);
    }
  };

  // Helpers for Action Badges & Icons
  const getActionBadgeInfo = (actionType: string) => {
    const lower = (actionType || '').toLowerCase();
    if (lower.includes('explain')) {
      return {
        label: 'Explain Topic',
        icon: <Sparkles className="w-3.5 h-3.5" />,
        color: 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800/80',
      };
    }
    if (lower.includes('summary') || lower.includes('summarize')) {
      return {
        label: 'Summarize Notes',
        icon: <FileText className="w-3.5 h-3.5" />,
        color: 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/80',
      };
    }
    if (lower.includes('quiz')) {
      return {
        label: 'Quiz',
        icon: <HelpCircle className="w-3.5 h-3.5" />,
        color: 'bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/80',
      };
    }
    if (lower.includes('plan')) {
      return {
        label: 'Study Plan',
        icon: <Calendar className="w-3.5 h-3.5" />,
        color: 'bg-purple-50 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800/80',
      };
    }
    return {
      label: actionType || 'PDF Analysis',
      icon: <FileCode className="w-3.5 h-3.5" />,
      color: 'bg-sky-50 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-800/80',
    };
  };

  const formatDate = (rawDate: any) => {
    if (!rawDate) return 'Just now';
    let d: Date;
    if (rawDate?.toDate && typeof rawDate.toDate === 'function') {
      d = rawDate.toDate();
    } else if (rawDate?.seconds) {
      d = new Date(rawDate.seconds * 1000);
    } else {
      d = new Date(rawDate);
    }
    if (isNaN(d.getTime())) return 'Recently';
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getResponsePreview = (item: HistoryItem): string => {
    const rawMarkdown = formatHistoryItemAsMarkdown(item);
    // Strip markdown tags for clean plain text preview
    const cleanText = rawMarkdown
      .replace(/#+\s+/g, '')
      .replace(/[*_`]/g, '')
      .replace(/[-*]\s+/g, '')
      .replace(/\n+/g, ' ')
      .trim();
    if (cleanText.length <= 150) return cleanText;
    return cleanText.slice(0, 150) + '...';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Cloud Persistence Engine
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
            Study History
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
            Access, review, search, and export all your past AI explanations, note summaries, practice quizzes, and study plans stored safely in Firestore.
          </p>
        </div>

        <Link
          to="/workspace"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] cursor-pointer shrink-0"
        >
          <BookOpen className="w-4 h-4" />
          <span>Go to AI Workspace</span>
        </Link>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input Bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search history by Topic, Prompt, or File Name..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 backdrop-blur-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
            </span>
            <select
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value as 'newest' | 'oldest')}
              className="py-2.5 px-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 backdrop-blur-sm cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Filter Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
          {FILTER_CHIPS.map(chip => {
            const isSelected = selectedFilter === chip;
            return (
              <button
                key={chip}
                onClick={() => setSelectedFilter(chip)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading Skeletons */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      )}

      {/* Empty State when no history records exist */}
      {!isLoading && displayedItems.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-white/40 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xl p-12 text-center space-y-4 max-w-lg mx-auto"
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto border border-indigo-200 dark:border-indigo-800">
            <Clock className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
              {historyItems.length === 0 ? 'No study history yet.' : 'No matching records found'}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {historyItems.length === 0
                ? 'Generate explanations, practice quizzes, summaries, or study plans in the AI Workspace to save them automatically.'
                : 'Try adjusting your search terms or filter chip parameters.'}
            </p>
          </div>
          <div className="pt-2">
            {historyItems.length === 0 ? (
              <Button
                variant="primary"
                onClick={() => navigate('/workspace')}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Start Studying
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedFilter('All');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </motion.div>
      )}

      {/* History Items Grid */}
      {!isLoading && displayedItems.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {displayedItems.map((item, index) => {
              const badge = getActionBadgeInfo(item.actionType);
              const preview = getResponsePreview(item);

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                  className="rounded-2xl border border-white/50 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-lg hover:shadow-xl shadow-slate-200/50 dark:shadow-none p-5 space-y-4 flex flex-col justify-between group transition-all relative overflow-hidden"
                >
                  {/* Glowing Top Subtle Gradient */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Card Header */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      {/* Action Type Badge */}
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm ${badge.color}`}>
                        {badge.icon}
                        <span>{badge.label}</span>
                      </span>

                      {/* Source Type Badge */}
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 truncate max-w-[120px]">
                        {item.sourceType === 'PDF' ? `📄 ${item.fileName || 'PDF Document'}` : '📝 Text Input'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {item.title || 'Study Session'}
                    </h3>

                    {/* Date & Prompt */}
                    <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                      <p className="flex items-center gap-1 font-mono text-[11px]">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{formatDate(item.createdAt)}</span>
                      </p>
                      {item.prompt && (
                        <p className="line-clamp-1 italic text-slate-600 dark:text-slate-300">
                          "{item.prompt}"
                        </p>
                      )}
                    </div>

                    {/* Response Preview */}
                    <div className="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/50 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed font-sans">
                      {preview || 'No text preview available.'}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between gap-1 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveViewItem(item)}
                        icon={<Eye className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                        title="View Full Response"
                      >
                        View
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(item)}
                        icon={copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                        title="Copy Markdown"
                      >
                        {copiedId === item.id ? 'Copied' : 'Copy'}
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownloadPdf(item)}
                        isLoading={downloadingPdfId === item.id}
                        icon={<Download className="w-3.5 h-3.5 text-slate-500" />}
                        title="Download PDF"
                      >
                        PDF
                      </Button>
                    </div>

                    <button
                      onClick={() => setDeleteTargetItem(item)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                      title="Delete History Record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* VIEW FULL RESPONSE MODAL */}
      <AnimatePresence>
        {activeViewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden my-8"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 bg-slate-50/80 dark:bg-slate-950/80">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      {activeViewItem.actionType}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      {formatDate(activeViewItem.createdAt)}
                    </span>
                  </div>
                  <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white mt-1">
                    {activeViewItem.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(activeViewItem)}
                    icon={copiedId === activeViewItem.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  >
                    {copiedId === activeViewItem.id ? 'Copied' : 'Copy'}
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleDownloadPdf(activeViewItem)}
                    isLoading={downloadingPdfId === activeViewItem.id}
                    icon={<Download className="w-4 h-4" />}
                  >
                    Download PDF
                  </Button>
                  <button
                    onClick={() => setActiveViewItem(null)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                {activeViewItem.prompt && (
                  <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-bold uppercase tracking-wider text-slate-500 block mb-1">
                      Prompt Context:
                    </span>
                    {activeViewItem.prompt}
                  </div>
                )}

                {/* Render interactive component based on response type */}
                {(() => {
                  const actionLower = (activeViewItem.actionType || '').toLowerCase();
                  const resp = activeViewItem.response;

                  if (actionLower.includes('explain') && typeof resp === 'object' && resp.simpleExplanation) {
                    return <ExplainTopicView data={resp} onToast={addToast} />;
                  }
                  if ((actionLower.includes('summary') || actionLower.includes('summarize')) && typeof resp === 'object' && resp.summary) {
                    return <SummarizeNotesView data={resp} onToast={addToast} />;
                  }
                  if (actionLower.includes('quiz') && typeof resp === 'object' && resp.questions) {
                    return <QuizView data={resp} onToast={addToast} />;
                  }
                  if (actionLower.includes('plan') && typeof resp === 'object' && resp.dailySchedule) {
                    return <StudyPlanView data={resp} onToast={addToast} />;
                  }

                  // Default Markdown view fallback
                  const markdownText = formatHistoryItemAsMarkdown(activeViewItem);
                  return (
                    <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap font-mono leading-relaxed overflow-x-auto">
                      {markdownText}
                    </div>
                  );
                })()}
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex justify-end">
                <Button variant="outline" onClick={() => setActiveViewItem(null)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONFIRM DELETE MODAL */}
      <AnimatePresence>
        {deleteTargetItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 w-full max-w-md space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                    Delete Study Record?
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    This action will permanently delete the entry from your Firestore database.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <p className="font-bold text-slate-800 dark:text-slate-200 truncate">
                  {deleteTargetItem.title}
                </p>
                <p className="text-slate-500">
                  Action: {deleteTargetItem.actionType} • Date: {formatDate(deleteTargetItem.createdAt)}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setDeleteTargetItem(null)}
                  disabled={isDeleting}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  onClick={confirmDelete}
                  isLoading={isDeleting}
                  icon={<Trash2 className="w-4 h-4" />}
                >
                  Delete Item
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
