import {
  ExplainTopicResult,
  SummarizeNotesResult,
  QuizResult,
  StudyPlanResult,
} from '../types';

export async function apiExplainTopic(
  topic: string,
  explanationLevel: 'Beginner' | 'Intermediate' | 'Advanced' = 'Intermediate',
  contextText?: string
): Promise<ExplainTopicResult> {
  const res = await fetch('/api/ai/explain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, explanationLevel, contextText }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to explain topic');
  }

  const json = await res.json();
  return json.data;
}

export async function apiSummarizeNotes(text: string, title?: string): Promise<SummarizeNotesResult> {
  const res = await fetch('/api/ai/summarize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, title }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to summarize notes');
  }

  const json = await res.json();
  return json.data;
}

export async function apiGenerateQuiz(
  text?: string,
  topic?: string,
  difficulty = 'Medium',
  questionCount = 10
): Promise<QuizResult> {
  const res = await fetch('/api/ai/quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, topic, difficulty, questionCount }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to generate quiz');
  }

  const json = await res.json();
  return json.data;
}

export async function apiCreateStudyPlan(params: {
  examDate: string;
  dailyHours: number;
  subjects?: string;
  topic?: string;
  prioritySubject?: string;
  text?: string;
}): Promise<StudyPlanResult> {
  const res = await fetch('/api/ai/study-plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to create study plan');
  }

  const json = await res.json();
  return json.data;
}

export async function apiSendChatMessage(
  message: string,
  history: { role: string; content: string }[],
  contextText?: string
): Promise<string> {
  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history, contextText }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || 'Failed to communicate with Forge Assistant');
  }

  const json = await res.json();
  return json.reply;
}
