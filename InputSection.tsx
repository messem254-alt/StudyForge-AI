import React, { useState, useRef } from 'react';
import { Upload, FileText, Sparkles, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { extractTextFromPdf } from '../../services/pdfService';
import { saveUploadedFileMetadata } from '../../services/firebaseService';
import { SAMPLE_STUDY_MATERIALS, SampleTopic } from '../../utils/sampleData';
import { DocumentContent } from '../../types';

interface InputSectionProps {
  inputText: string;
  onChangeInputText: (text: string) => void;
  activeDocument: DocumentContent | null;
  onSetDocument: (doc: DocumentContent | null) => void;
  onToast?: (title: string, message?: string, type?: 'success' | 'error' | 'info') => void;
}

export const InputSection: React.FC<InputSectionProps> = ({
  inputText,
  onChangeInputText,
  activeDocument,
  onSetDocument,
  onToast,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (file: File) => {
    if (!file) return;

    setIsProcessingFile(true);
    onToast?.('Processing File...', `Extracting content from ${file.name}`, 'info');

    const formatSize = (bytes: number) => {
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    try {
      const fileSizeFormatted = formatSize(file.size);
      let pages = 1;
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        const result = await extractTextFromPdf(file);
        pages = result.pageCount;
        const doc: DocumentContent = {
          fileName: file.name,
          fileType: 'PDF',
          fileSizeFormatted,
          text: result.text,
          pageCount: result.pageCount,
          wordCount: result.wordCount,
          uploadDate: new Date().toLocaleDateString(),
        };
        onSetDocument(doc);
        onChangeInputText(result.text);
        onToast?.('PDF Processed!', `Successfully extracted ${result.pageCount} pages (${result.wordCount} words) from ${file.name}`, 'success');
      } else {
        // Text / Markdown file
        const text = await file.text();
        const words = text.split(/\s+/).filter(Boolean).length;
        const doc: DocumentContent = {
          fileName: file.name,
          fileType: 'Text Document',
          fileSizeFormatted,
          text,
          wordCount: words,
          uploadDate: new Date().toLocaleDateString(),
        };
        onSetDocument(doc);
        onChangeInputText(text);
        onToast?.('Document Loaded!', `Successfully loaded ${file.name}`, 'success');
      }

      // Save metadata to Firestore collection 'uploaded_files'
      const firestoreRes = await saveUploadedFileMetadata({
        fileName: file.name,
        fileSize: fileSizeFormatted,
        pageCount: pages,
      });
      if (firestoreRes.success) {
        onToast?.('File Saved to Firestore', `Metadata for ${file.name} stored in uploaded_files`, 'success');
      }
    } catch (err: any) {
      console.error('File upload error:', err);
      onToast?.('Upload Failed', err.message || 'Failed to extract text from file', 'error');
    } finally {
      setIsProcessingFile(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSelectSample = (sample: SampleTopic) => {
    onChangeInputText(sample.fullText);
    const doc: DocumentContent = {
      fileName: `${sample.title}.txt`,
      fileType: 'Sample Material',
      text: sample.fullText,
      wordCount: sample.fullText.split(/\s+/).length,
      uploadDate: new Date().toLocaleDateString(),
    };
    onSetDocument(doc);
    onToast?.('Sample Loaded!', `Loaded "${sample.title}" into workspace`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Drag and Drop & File Upload Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative rounded-3xl border-2 border-dashed p-10 sm:p-12 min-h-[220px] flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/50 scale-[1.01]'
            : activeDocument
            ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/30'
            : 'border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 hover:border-indigo-400 dark:hover:border-indigo-600 shadow-sm'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.md,.doc,.docx"
          className="hidden"
          onChange={e => e.target.files?.[0] && handleFileChange(e.target.files[0])}
        />

        <div className="flex flex-col items-center justify-center space-y-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform ${
            activeDocument ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' : 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shadow-sm'
          }`}>
            {activeDocument ? <CheckCircle2 className="w-7 h-7" /> : <Upload className="w-7 h-7 animate-bounce [animation-duration:2s]" />}
          </div>

          {activeDocument ? (
            <div className="space-y-2 max-w-lg">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Ready for AI Analysis</span>
              </div>
              <h4 className="font-heading font-extrabold text-slate-900 dark:text-white text-lg sm:text-xl">
                {activeDocument.fileName}
              </h4>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  Type: {activeDocument.fileType}
                </span>
                {activeDocument.fileSizeFormatted && (
                  <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    Size: {activeDocument.fileSizeFormatted}
                  </span>
                )}
                {activeDocument.pageCount && (
                  <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    Pages: {activeDocument.pageCount} Pages
                  </span>
                )}
                <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  Words: {activeDocument.wordCount} Words
                </span>
              </div>
              <p className="text-xs text-slate-400 pt-1">Click or drag & drop another file to replace</p>
            </div>
          ) : (
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-slate-900 dark:text-white text-lg sm:text-xl">
                Upload PDF Document or Drag & Drop File
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Upload your course notes, slides, or PDF textbooks to summarize, ask questions, or generate quizzes instantly.
              </p>
              <div className="pt-2 flex items-center justify-center gap-2">
                <span className="text-[11px] px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 font-medium">
                  PDF, TXT, MD supported (Up to 50MB)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Or Divider */}
      <div className="relative flex items-center justify-center">
        <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
        <span className="bg-slate-50 dark:bg-slate-950 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 shrink-0">
          OR PASTE STUDY NOTES DIRECTLY
        </span>
        <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
      </div>

      {/* Text Area */}
      <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-indigo-500" />
            Study Notes & Syllabus Text
          </label>
          <span className="text-xs text-slate-400">
            {inputText.length > 0 ? `${inputText.split(/\s+/).filter(Boolean).length} words` : 'Empty'}
          </span>
        </div>

        <textarea
          value={inputText}
          onChange={e => onChangeInputText(e.target.value)}
          placeholder="Paste your lecture notes, textbook excerpt, assignment prompt, or study topic here..."
          rows={7}
          className="w-full bg-transparent border-none text-sm text-slate-900 dark:text-white focus:outline-none resize-y leading-relaxed font-body"
        />

        {inputText.length > 0 && (
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                onChangeInputText('');
                onSetDocument(null);
              }}
              className="text-xs text-slate-400 hover:text-rose-500 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Clear Text
            </button>
          </div>
        )}
      </div>

      {/* Sample Material One-Click Pickers */}
      <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            Try Pre-Loaded University Sample Materials
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {SAMPLE_STUDY_MATERIALS.map(sample => (
            <button
              key={sample.id}
              onClick={() => handleSelectSample(sample)}
              className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-800/60 hover:border-indigo-500 dark:hover:border-indigo-500 text-left transition-all hover:scale-[1.01] cursor-pointer group shadow-2xs"
            >
              <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide block">
                {sample.category}
              </span>
              <h5 className="font-heading font-bold text-xs text-slate-900 dark:text-white mt-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                {sample.title}
              </h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-snug">
                {sample.snippet}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
