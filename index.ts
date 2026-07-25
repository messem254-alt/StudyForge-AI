export type ActionType = 
  | 'explain'
  | 'summarize'
  | 'quiz'
  | 'study-plan'
  | 'pdf-analyze';

export interface ExplainTopicResult {
  topic: string;
  explanationLevel?: string;
  simpleExplanation: string;
  realLifeExample: string;
  keyPoints: string[];
  commonMistakes: string[];
  quickRevisionTips: string[];
}

export interface DefinitionItem {
  term: string;
  definition: string;
}

export interface FormulaItem {
  name: string;
  formula: string;
  explanation: string;
}

export interface SummarizeNotesResult {
  title: string;
  summary: string;
  keyPoints: string[];
  importantDefinitions: DefinitionItem[];
  importantFormulas: FormulaItem[];
  finalRevisionNotes: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  difficulty: string;
}

export interface QuizResult {
  quizTitle: string;
  difficulty: string;
  questionCount?: number;
  questions: QuizQuestion[];
}

export interface StudyPlanDay {
  dayNumber: number;
  title: string;
  topicsToCover: string[];
  estimatedHours: number;
  actionItems: string[];
}

export interface StudyPlanResult {
  planTitle: string;
  examDate: string;
  dailyHours: number;
  prioritySubject?: string;
  totalDays: number;
  overview: string;
  dailySchedule: StudyPlanDay[];
  revisionDays: string[];
  practiceQuizDays: string[];
  finalRevisionStrategy: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DocumentContent {
  fileName: string;
  fileType: string;
  fileSizeFormatted?: string;
  text: string;
  pageCount?: number;
  wordCount?: number;
  uploadDate: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';
