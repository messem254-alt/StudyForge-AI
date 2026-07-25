import {
  collection,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface HistoryItem {
  id: string;
  actionType: string; // 'Explain Topic' | 'Summarize Notes' | 'Quiz' | 'Study Plan' | 'PDF Analysis'
  title: string;
  prompt: string;
  response: any;
  sourceType: 'Text' | 'PDF';
  fileName?: string;
  createdAt: any;
}

export interface SaveHistoryInput {
  actionType: string;
  title: string;
  prompt: string;
  response: any;
  sourceType: 'Text' | 'PDF';
  fileName?: string;
}

export interface AiHistoryRecord {
  response: any;
  actionType: string;
  sourceType: 'Text' | 'PDF';
  fileName?: string;
  timestamp?: any;
}

export interface QuizRecord {
  topic: string;
  numberOfQuestions: number;
  difficulty: string;
  generatedQuestions: any[];
  timestamp?: any;
}

export interface StudyPlanRecord {
  subjects: string;
  examDate: string;
  dailyStudyHours: number;
  prioritySubject?: string;
  generatedPlan: any;
  timestamp?: any;
}

export interface UploadedFileRecord {
  fileName: string;
  fileSize: string | number;
  pageCount?: number;
  uploadTime?: string;
}

export interface UserPreferencesRecord {
  selectedTheme?: string;
  explanationLevel?: string;
  preferredQuizLength?: number;
  updatedAt?: string;
}

/**
 * Save history entry to Firestore collection 'ai_history'
 */
export async function saveHistory(data: SaveHistoryInput): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!db) {
    console.warn('Firestore is not available. Skipping saveHistory.');
    return { success: false, error: 'Firestore unavailable' };
  }
  try {
    const docRef = await addDoc(collection(db, 'ai_history'), {
      actionType: data.actionType,
      title: data.title || 'Untitled Session',
      prompt: data.prompt || '',
      response: data.response,
      sourceType: data.sourceType || 'Text',
      fileName: data.fileName || null,
      createdAt: serverTimestamp(),
      timestamp: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (err: any) {
    console.error('Error saving history item to Firestore:', err);
    return { success: false, error: err.message || 'Failed to save history' };
  }
}

/**
 * Fetch all study history items from Firestore 'ai_history' collection
 */
export async function getHistory(): Promise<HistoryItem[]> {
  if (!db) return [];
  try {
    const q = query(collection(db, 'ai_history'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const historyList: HistoryItem[] = [];
    querySnapshot.forEach((docSnap) => {
      const d = docSnap.data();
      historyList.push({
        id: docSnap.id,
        actionType: d.actionType || 'AI Response',
        title: d.title || 'Untitled Session',
        prompt: d.prompt || '',
        response: d.response || d,
        sourceType: d.sourceType || 'Text',
        fileName: d.fileName || undefined,
        createdAt: d.createdAt || d.timestamp || new Date().toISOString(),
      });
    });
    return historyList;
  } catch (err) {
    console.warn('Ordered query failed, falling back to unindexed fetch:', err);
    try {
      const snap = await getDocs(collection(db, 'ai_history'));
      const historyList: HistoryItem[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        historyList.push({
          id: docSnap.id,
          actionType: d.actionType || 'AI Response',
          title: d.title || 'Untitled Session',
          prompt: d.prompt || '',
          response: d.response || d,
          sourceType: d.sourceType || 'Text',
          fileName: d.fileName || undefined,
          createdAt: d.createdAt || d.timestamp || new Date().toISOString(),
        });
      });
      return historyList.sort((a, b) => {
        const timeA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : new Date(a.createdAt || 0).getTime();
        const timeB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : new Date(b.createdAt || 0).getTime();
        return timeB - timeA;
      });
    } catch (fallbackErr) {
      console.error('Failed to getHistory:', fallbackErr);
      return [];
    }
  }
}

/**
 * Delete a study history item by ID from Firestore
 */
export async function deleteHistory(id: string): Promise<{ success: boolean; error?: string }> {
  if (!db) return { success: false, error: 'Firestore unavailable' };
  try {
    await deleteDoc(doc(db, 'ai_history', id));
    return { success: true };
  } catch (err: any) {
    console.error('Error deleting history doc:', err);
    return { success: false, error: err.message || 'Failed to delete history item' };
  }
}

/**
 * Helper search & filter function for history items
 */
export function searchHistory(
  items: HistoryItem[],
  queryText: string,
  filterAction: string = 'All',
  sortOrder: 'newest' | 'oldest' = 'newest'
): HistoryItem[] {
  let filtered = [...items];

  if (filterAction && filterAction !== 'All') {
    const target = filterAction.toLowerCase();
    filtered = filtered.filter(item => {
      const itemAction = (item.actionType || '').toLowerCase();
      if (target.includes('explain') && itemAction.includes('explain')) return true;
      if (target.includes('summary') && (itemAction.includes('summary') || itemAction.includes('summarize'))) return true;
      if (target.includes('quiz') && itemAction.includes('quiz')) return true;
      if (target.includes('plan') && itemAction.includes('plan')) return true;
      if (target.includes('pdf') && (itemAction.includes('pdf') || item.sourceType === 'PDF')) return true;
      return itemAction === target;
    });
  }

  if (queryText.trim()) {
    const q = queryText.toLowerCase().trim();
    filtered = filtered.filter(item => {
      const inTitle = item.title?.toLowerCase().includes(q);
      const inPrompt = item.prompt?.toLowerCase().includes(q);
      const inFileName = item.fileName?.toLowerCase().includes(q);
      const inAction = item.actionType?.toLowerCase().includes(q);
      return inTitle || inPrompt || inFileName || inAction;
    });
  }

  filtered.sort((a, b) => {
    const timeA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : new Date(a.createdAt || 0).getTime();
    const timeB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : new Date(b.createdAt || 0).getTime();
    return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
  });

  return filtered;
}

export interface QuizRecord {
  topic: string;
  numberOfQuestions: number;
  difficulty: string;
  generatedQuestions: any[];
  timestamp?: any;
}

export interface StudyPlanRecord {
  subjects: string;
  examDate: string;
  dailyStudyHours: number;
  prioritySubject?: string;
  generatedPlan: any;
  timestamp?: any;
}

export interface UploadedFileRecord {
  fileName: string;
  fileSize: string | number;
  pageCount?: number;
  uploadTime?: string;
}

export interface UserPreferencesRecord {
  selectedTheme?: string;
  explanationLevel?: string;
  preferredQuizLength?: number;
  updatedAt?: string;
}

/**
 * Save every generated AI response into collection 'ai_history'
 */
export async function saveAiHistory(data: AiHistoryRecord): Promise<{ success: boolean; id?: string; error?: string }> {
  return saveHistory({
    actionType: data.actionType,
    title: data.fileName || 'AI Study Session',
    prompt: '',
    response: data.response,
    sourceType: data.sourceType || 'Text',
    fileName: data.fileName,
  });
}


/**
 * 2. Save every generated quiz into collection 'quizzes'
 */
export async function saveQuiz(data: QuizRecord): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!db) {
    console.warn('Firestore is not available. Skipping saveQuiz.');
    return { success: false, error: 'Firestore unavailable' };
  }
  try {
    const docRef = await addDoc(collection(db, 'quizzes'), {
      topic: data.topic,
      numberOfQuestions: data.numberOfQuestions,
      difficulty: data.difficulty,
      generatedQuestions: data.generatedQuestions,
      timestamp: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (err: any) {
    console.error('Error saving to quizzes:', err);
    return { success: false, error: err.message || 'Failed to save quiz' };
  }
}

/**
 * 3. Save every generated study plan into collection 'study_plans'
 */
export async function saveStudyPlan(data: StudyPlanRecord): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!db) {
    console.warn('Firestore is not available. Skipping saveStudyPlan.');
    return { success: false, error: 'Firestore unavailable' };
  }
  try {
    const docRef = await addDoc(collection(db, 'study_plans'), {
      subjects: data.subjects,
      examDate: data.examDate,
      dailyStudyHours: data.dailyStudyHours,
      prioritySubject: data.prioritySubject || '',
      generatedPlan: data.generatedPlan,
      timestamp: serverTimestamp(),
    });
    return { success: true, id: docRef.id };
  } catch (err: any) {
    console.error('Error saving to study_plans:', err);
    return { success: false, error: err.message || 'Failed to save study plan' };
  }
}

/**
 * 4. Save uploaded PDF metadata into collection 'uploaded_files'
 */
export async function saveUploadedFileMetadata(data: UploadedFileRecord): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!db) {
    console.warn('Firestore is not available. Skipping saveUploadedFileMetadata.');
    return { success: false, error: 'Firestore unavailable' };
  }
  try {
    const docRef = await addDoc(collection(db, 'uploaded_files'), {
      fileName: data.fileName,
      fileSize: data.fileSize,
      pageCount: data.pageCount || 1,
      uploadTime: new Date().toISOString(),
    });
    return { success: true, id: docRef.id };
  } catch (err: any) {
    console.error('Error saving to uploaded_files:', err);
    return { success: false, error: err.message || 'Failed to save uploaded file metadata' };
  }
}

/**
 * 5. Save user preferences into collection 'user_preferences'
 */
export async function saveUserPreferences(data: UserPreferencesRecord): Promise<{ success: boolean; error?: string }> {
  if (!db) {
    console.warn('Firestore is not available. Skipping saveUserPreferences.');
    return { success: false, error: 'Firestore unavailable' };
  }
  try {
    await setDoc(doc(db, 'user_preferences', 'settings'), {
      ...data,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    return { success: true };
  } catch (err: any) {
    console.error('Error saving to user_preferences:', err);
    return { success: false, error: err.message || 'Failed to save user preferences' };
  }
}

/**
 * Fetch current user preferences from Firestore
 */
export async function getUserPreferences(): Promise<UserPreferencesRecord | null> {
  if (!db) return null;
  try {
    const docSnap = await getDoc(doc(db, 'user_preferences', 'settings'));
    if (docSnap.exists()) {
      return docSnap.data() as UserPreferencesRecord;
    }
  } catch (err) {
    console.error('Error reading user_preferences:', err);
  }
  return null;
}
