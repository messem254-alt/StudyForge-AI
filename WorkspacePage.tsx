import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ActionType, DocumentContent, ExplainTopicResult, SummarizeNotesResult, QuizResult, StudyPlanResult } from '../types';
import { InputSection } from '../components/workspace/InputSection';
import { QuickActions } from '../components/workspace/QuickActions';
import { PdfAnalysisView } from '../components/workspace/PdfAnalysisView';
import { ExplainTopicView } from '../components/workspace/ExplainTopicView';
import { SummarizeNotesView } from '../components/workspace/SummarizeNotesView';
import { QuizView } from '../components/workspace/QuizView';
import { StudyPlanView } from '../components/workspace/StudyPlanView';
import { ForgeAssistantChat } from '../components/workspace/ForgeAssistantChat';
import { CardSkeleton } from '../components/ui/Skeleton';
import { ToastContainer, ToastMessage } from '../components/ui/Toast';
import { SAMPLE_STUDY_MATERIALS } from '../utils/sampleData';
import {
  apiExplainTopic,
  apiSummarizeNotes,
  apiGenerateQuiz,
  apiCreateStudyPlan,
} from '../services/geminiService';
import {
  saveHistory,
  saveAiHistory,
  saveQuiz,
  saveStudyPlan,
  saveUserPreferences,
  getUserPreferences,
} from '../services/firebaseService';
import { Sparkles, Bot, ArrowLeft, RefreshCw, Layers } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const WorkspacePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [inputText, setInputText] = useState('');
  const [activeDocument, setActiveDocument] = useState<DocumentContent | null>(null);
  const [activeAction, setActiveAction] = useState<ActionType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Response States
  const [explainResult, setExplainResult] = useState<ExplainTopicResult | null>(null);
  const [summarizeResult, setSummarizeResult] = useState<SummarizeNotesResult | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [studyPlanResult, setStudyPlanResult] = useState<StudyPlanResult | null>(null);

  // Chat Follow-up Trigger state
  const [chatInitialMessage, setChatInitialMessage] = useState<string | undefined>(undefined);
  const [isChatExpanded, setIsChatExpanded] = useState(false);

  // Auto-load sample material if requested via URL parameter
  useEffect(() => {
    if (searchParams.get('sample') === 'true' && !activeDocument && !inputText) {
      const sample = SAMPLE_STUDY_MATERIALS[0];
      setInputText(sample.fullText);
      setActiveDocument({
        fileName: `${sample.title}.txt`,
        fileType: 'Sample Material',
        text: sample.fullText,
        wordCount: sample.fullText.split(/\s+/).length,
        uploadDate: new Date().toLocaleDateString(),
      });
      addToast('Sample Material Loaded', `Loaded pre-selected sample: "${sample.title}"`, 'success');
    }
  }, [searchParams]);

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

  const handleExecuteAction = async (action: ActionType, params?: any) => {
    const textToProcess = activeDocument?.text || inputText;
    if (!textToProcess.trim()) {
      addToast('Input Required', 'Please paste notes or upload a PDF document first', 'error');
      return;
    }

    setIsLoading(true);
    setActiveAction(action);
    addToast('Generating with Gemini AI...', 'Forge Assistant is synthesizing your material', 'info');

    try {
      const sourceType = activeDocument ? 'PDF' : 'Text';
      const fileName = activeDocument?.fileName;

      if (action === 'explain') {
        const topic = params?.topic || activeDocument?.fileName || 'Main Topic';
        const level = params?.explanationLevel || 'Intermediate';
        const result = await apiExplainTopic(topic, level, textToProcess);
        setExplainResult(result);
        addToast('Topic Explained!', `Breakdown created at ${level} level`, 'success');

        // Save to Firestore ai_history collection & user_preferences
        const historyRes = await saveHistory({
          actionType: sourceType === 'PDF' ? 'PDF Analysis' : 'Explain Topic',
          title: topic,
          prompt: `Topic: ${topic} (${level} Level)`,
          response: result,
          sourceType,
          fileName,
        });
        if (historyRes.success) {
          addToast('Saved to History', 'AI response logged in ai_history collection', 'success');
        }
        await saveUserPreferences({ explanationLevel: level });
      } else if (action === 'summarize') {
        const result = await apiSummarizeNotes(textToProcess, activeDocument?.fileName || 'Study Notes');
        setSummarizeResult(result);
        addToast('Summary Ready!', 'Extracted key points, definitions & revision notes', 'success');

        // Save to Firestore ai_history collection
        const historyRes = await saveHistory({
          actionType: sourceType === 'PDF' ? 'PDF Analysis' : 'Summarize Notes',
          title: result.title || fileName || 'Notes Summary',
          prompt: textToProcess.slice(0, 150) + (textToProcess.length > 150 ? '...' : ''),
          response: result,
          sourceType,
          fileName,
        });
        if (historyRes.success) {
          addToast('Saved to History', 'Summary response saved in ai_history collection', 'success');
        }
      } else if (action === 'quiz') {
        const difficulty = params?.difficulty || 'Medium';
        const count = params?.questionCount || 10;
        const result = await apiGenerateQuiz(textToProcess, activeDocument?.fileName || 'Study Material', difficulty, count);
        setQuizResult(result);
        addToast('Quiz Generated!', `${count} Practice questions ready to test your knowledge`, 'success');

        // Save to Firestore ai_history & quizzes
        const historyRes = await saveHistory({
          actionType: 'Quiz',
          title: result.quizTitle || fileName || 'Practice Quiz',
          prompt: `Difficulty: ${difficulty} | Questions: ${count}`,
          response: result,
          sourceType,
          fileName,
        });
        const quizRes = await saveQuiz({
          topic: activeDocument?.fileName || result.quizTitle || 'Study Material',
          numberOfQuestions: result.questions?.length || count,
          difficulty: result.difficulty || difficulty,
          generatedQuestions: result.questions || [],
        });
        if (historyRes.success || quizRes.success) {
          addToast('Saved to History', 'Quiz stored in quizzes & ai_history collections', 'success');
        }
        await saveUserPreferences({ preferredQuizLength: count });
      } else if (action === 'study-plan') {
        const examDate = params?.examDate || new Date().toISOString().split('T')[0];
        const dailyHours = params?.dailyHours || 3;
        const subjects = params?.subjects || activeDocument?.fileName || 'Course Material';
        const prioritySubject = params?.prioritySubject;
        const result = await apiCreateStudyPlan({
          examDate,
          dailyHours,
          subjects,
          prioritySubject,
          text: textToProcess,
        });
        setStudyPlanResult(result);
        addToast('Study Plan Created!', 'Personalized day-by-day exam schedule generated', 'success');

        // Save to Firestore ai_history & study_plans
        const historyRes = await saveHistory({
          actionType: 'Study Plan',
          title: result.planTitle || 'Study Schedule',
          prompt: `Subjects: ${subjects} | Target: ${examDate} (${dailyHours}h/day)`,
          response: result,
          sourceType,
          fileName,
        });
        const planRes = await saveStudyPlan({
          subjects,
          examDate,
          dailyStudyHours: Number(dailyHours),
          prioritySubject: prioritySubject || '',
          generatedPlan: result,
        });
        if (historyRes.success || planRes.success) {
          addToast('Saved to History', 'Study plan stored in study_plans & ai_history collections', 'success');
        }
      }
    } catch (err: any) {
      console.error('Error executing AI action:', err);
      addToast('Generation Error', err.message || 'Failed to process request with Gemini AI', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAskFollowUp = (contextPrompt: string) => {
    setChatInitialMessage(contextPrompt);
    setIsChatExpanded(true);
    addToast('Ask Forge Assistant', 'Follow-up question sent to AI tutor chat', 'info');
  };

  const currentContentContext = activeDocument?.text || inputText;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

      {/* Workspace Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Interactive AI Learning Environment
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1">
            StudyForge AI Workspace
          </h1>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-2 text-xs">
          {activeDocument && (
            <span className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-medium truncate max-w-xs">
              📄 {activeDocument.fileName}
            </span>
          )}
          {inputText && !activeDocument && (
            <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
              📝 Notes Loaded
            </span>
          )}
        </div>
      </div>

      {/* Main Grid: Left Column Workspace Input & Actions | Right Column Forge Assistant */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Workspace Main Column */}
        <div className="lg:col-span-8 space-y-8">
          {/* Active PDF View if uploaded */}
          {activeDocument && (
            <PdfAnalysisView
              document={activeDocument}
              onSelectAction={action => handleExecuteAction(action)}
              onClearDocument={() => {
                setActiveDocument(null);
                setInputText('');
                addToast('Document Cleared', 'Workspace reset', 'info');
              }}
              isLoading={isLoading}
            />
          )}

          {/* Input Section (PDF Upload / Text Paste) */}
          <InputSection
            inputText={inputText}
            onChangeInputText={setInputText}
            activeDocument={activeDocument}
            onSetDocument={setActiveDocument}
            onToast={addToast}
          />

          {/* Quick AI Actions Selector */}
          <QuickActions
            onTriggerAction={(action, params) => handleExecuteAction(action, params)}
            isLoading={isLoading}
            disabled={!currentContentContext.trim()}
          />

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm animate-pulse">
                <Sparkles className="w-4 h-4" />
                <span>Forge Assistant is processing your study material with Gemini AI...</span>
              </div>
              <CardSkeleton />
            </div>
          )}

          {/* Output Display Area */}
          {!isLoading && (
            <div className="space-y-8">
              {activeAction === 'explain' && explainResult && (
                <ExplainTopicView
                  data={explainResult}
                  onRegenerate={() => handleExecuteAction('explain')}
                  onAskFollowUp={handleAskFollowUp}
                  onToast={addToast}
                  isRegenerating={isLoading}
                />
              )}

              {activeAction === 'summarize' && summarizeResult && (
                <SummarizeNotesView
                  data={summarizeResult}
                  onRegenerate={() => handleExecuteAction('summarize')}
                  onAskFollowUp={handleAskFollowUp}
                  onToast={addToast}
                  isRegenerating={isLoading}
                />
              )}

              {activeAction === 'quiz' && quizResult && (
                <QuizView
                  data={quizResult}
                  onRegenerate={() => handleExecuteAction('quiz')}
                  onAskFollowUp={handleAskFollowUp}
                  onToast={addToast}
                  isRegenerating={isLoading}
                />
              )}

              {activeAction === 'study-plan' && studyPlanResult && (
                <StudyPlanView
                  data={studyPlanResult}
                  onRegenerate={() => handleExecuteAction('study-plan')}
                  onAskFollowUp={handleAskFollowUp}
                  onToast={addToast}
                  isRegenerating={isLoading}
                />
              )}
            </div>
          )}
        </div>

        {/* Right Column: Forge Assistant Interactive AI Tutor Chat */}
        <div className="lg:col-span-4 sticky top-20">
          <ForgeAssistantChat
            contextText={currentContentContext}
            initialMessage={chatInitialMessage}
            onToast={addToast}
            isExpanded={isChatExpanded}
            onToggleExpand={() => setIsChatExpanded(!isChatExpanded)}
          />
        </div>
      </div>
    </div>
  );
};
