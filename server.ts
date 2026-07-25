import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Google Gen AI
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set in environment variables");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", appName: "StudyForge AI" });
});

// 1. Explain Topic Endpoint
app.post("/api/ai/explain", async (req, res) => {
  try {
    const { topic, explanationLevel = "Intermediate", contextText } = req.body;
    if (!topic && !contextText) {
      return res.status(400).json({ error: "Topic or context text is required" });
    }

    const ai = getAiClient();
    const prompt = `You are Forge Assistant, an expert university tutor. Explain the following topic/concept tailored specifically to a ${explanationLevel.toUpperCase()} target audience level.

Target Topic: ${topic || "Selected Concept from Material"}
Explanation Level Required: ${explanationLevel}
${explanationLevel === 'Beginner' ? 'Guidance: Use ultra-simple ELI5 terms, zero jargon, clear everyday analogies.' : ''}
${explanationLevel === 'Advanced' ? 'Guidance: Use high-level academic rigor, technical edge cases, precise definitions, and deep analytical depth.' : ''}
${contextText ? `Context/Notes provided:\n${contextText}` : ""}

Provide the output strictly in valid JSON matching this schema:
{
  "topic": "${topic || "Main Concept"}",
  "explanationLevel": "${explanationLevel}",
  "simpleExplanation": "A clear, engaging breakdown tailored to ${explanationLevel} level.",
  "realLifeExample": "A realistic, intuitive real-world analogy or practical example.",
  "keyPoints": ["Point 1", "Point 2", "Point 3", "Point 4"],
  "commonMistakes": ["Mistake 1 and how to avoid it", "Mistake 2 and how to avoid it"],
  "quickRevisionTips": ["Tip 1", "Tip 2", "Tip 3"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            explanationLevel: { type: Type.STRING },
            simpleExplanation: { type: Type.STRING },
            realLifeExample: { type: Type.STRING },
            keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
            commonMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
            quickRevisionTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["topic", "simpleExplanation", "realLifeExample", "keyPoints", "commonMistakes", "quickRevisionTips"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error("Error in /api/ai/explain:", error);
    return res.status(500).json({ error: error.message || "Failed to explain topic" });
  }
});

// 2. Summarize Notes Endpoint
app.post("/api/ai/summarize", async (req, res) => {
  try {
    const { text, title } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text or notes content is required" });
    }

    const ai = getAiClient();
    const prompt = `You are Forge Assistant, an expert academic summarizer. Summarize these study notes / document content.
Title/Subject: ${title || "Study Material"}
Notes Content:
${text}

Provide the output strictly in valid JSON matching this schema:
{
  "title": "${title || "Notes Summary"}",
  "summary": "A high-level executive summary of the entire text.",
  "keyPoints": ["Core concept 1", "Core concept 2", "Core concept 3", "Core concept 4"],
  "importantDefinitions": [
    { "term": "Term 1", "definition": "Definition 1" },
    { "term": "Term 2", "definition": "Definition 2" }
  ],
  "importantFormulas": [
    { "name": "Formula or Theorem name (or N/A)", "formula": "Mathematical notation or formula rule (or N/A)", "explanation": "Brief context" }
  ],
  "finalRevisionNotes": ["Quick review bullet 1", "Quick review bullet 2", "Quick review bullet 3"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
            importantDefinitions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  definition: { type: Type.STRING },
                },
                required: ["term", "definition"],
              },
            },
            importantFormulas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  formula: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ["name", "formula", "explanation"],
              },
            },
            finalRevisionNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["title", "summary", "keyPoints", "importantDefinitions", "importantFormulas", "finalRevisionNotes"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error("Error in /api/ai/summarize:", error);
    return res.status(500).json({ error: error.message || "Failed to summarize notes" });
  }
});

// 3. Generate Quiz Endpoint
app.post("/api/ai/quiz", async (req, res) => {
  try {
    const { text, topic, difficulty = "Medium", questionCount = 10 } = req.body;
    if (!text && !topic) {
      return res.status(400).json({ error: "Text or topic is required to generate quiz" });
    }

    const count = Math.min(Math.max(Number(questionCount) || 10, 5), 20);
    const ai = getAiClient();
    const prompt = `You are Forge Assistant, a university exam generator. Create a high-quality practice quiz of EXACTLY ${count} Multiple Choice Questions (MCQs) based on the input below.
Target Topic/Material: ${topic || "Provided Study Material"}
Difficulty: ${difficulty}
Total Questions Required: ${count}
${text ? `Source Text:\n${text}` : ""}

Requirements:
- Exactly ${count} questions.
- Each question must have 4 options (A, B, C, D).
- Specify correct option index (0 for A, 1 for B, 2 for C, 3 for D).
- Provide a clear, educational short explanation for why the answer is correct.
- Set difficulty level per question (${difficulty}).

Return JSON schema:
{
  "quizTitle": "Practice Quiz: ${topic || "Study Material"}",
  "difficulty": "${difficulty}",
  "questionCount": ${count},
  "questions": [
    {
      "id": 1,
      "question": "Question text here",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswerIndex": 0,
      "explanation": "Why Option A is correct...",
      "difficulty": "${difficulty}"
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quizTitle: { type: Type.STRING },
            difficulty: { type: Type.STRING },
            questionCount: { type: Type.INTEGER },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctAnswerIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                  difficulty: { type: Type.STRING },
                },
                required: ["id", "question", "options", "correctAnswerIndex", "explanation", "difficulty"],
              },
            },
          },
          required: ["quizTitle", "difficulty", "questions"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error("Error in /api/ai/quiz:", error);
    return res.status(500).json({ error: error.message || "Failed to generate quiz" });
  }
});

// 4. Create Study Plan Endpoint
app.post("/api/ai/study-plan", async (req, res) => {
  try {
    const { topic, subjects, text, examDate, dailyHours, prioritySubject } = req.body;
    if (!examDate || !dailyHours) {
      return res.status(400).json({ error: "Exam date and daily study hours are required" });
    }

    const mainTopic = topic || subjects || "Course Revision";
    const ai = getAiClient();
    const prompt = `You are Forge Assistant, an academic study planner. Create a realistic, highly effective, day-by-day study schedule for a university student.
Subjects/Topic: ${mainTopic}
Target Exam Date: ${examDate}
Daily Study Hours Available: ${dailyHours} hours
${prioritySubject ? `Priority Focus Subject: ${prioritySubject}` : ""}
${text ? `Syllabus/Notes Outline:\n${text}` : ""}

Return JSON schema:
{
  "planTitle": "Customized Study Plan: ${mainTopic}",
  "examDate": "${examDate}",
  "dailyHours": ${Number(dailyHours)},
  "prioritySubject": "${prioritySubject || mainTopic}",
  "totalDays": 7,
  "overview": "A strategic overview emphasizing ${prioritySubject || mainTopic} for peak exam readiness.",
  "dailySchedule": [
    {
      "dayNumber": 1,
      "title": "Day Title or Main Focus",
      "topicsToCover": ["Topic A", "Topic B"],
      "estimatedHours": ${Number(dailyHours)},
      "actionItems": ["Task 1", "Task 2", "Task 3"]
    }
  ],
  "revisionDays": ["Day 5: Mid-way review and flashcard testing", "Day 6: Mock exam under timed conditions"],
  "practiceQuizDays": ["Day 3: Topic Quiz 1", "Day 6: Full Practice Quiz"],
  "finalRevisionStrategy": "Concrete checklist for the 24 hours leading up to the exam."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            planTitle: { type: Type.STRING },
            examDate: { type: Type.STRING },
            dailyHours: { type: Type.NUMBER },
            prioritySubject: { type: Type.STRING },
            totalDays: { type: Type.INTEGER },
            overview: { type: Type.STRING },
            dailySchedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  topicsToCover: { type: Type.ARRAY, items: { type: Type.STRING } },
                  estimatedHours: { type: Type.NUMBER },
                  actionItems: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ["dayNumber", "title", "topicsToCover", "estimatedHours", "actionItems"],
              },
            },
            revisionDays: { type: Type.ARRAY, items: { type: Type.STRING } },
            practiceQuizDays: { type: Type.ARRAY, items: { type: Type.STRING } },
            finalRevisionStrategy: { type: Type.STRING },
          },
          required: ["planTitle", "examDate", "dailyHours", "totalDays", "overview", "dailySchedule", "revisionDays", "practiceQuizDays", "finalRevisionStrategy"],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error("Error in /api/ai/study-plan:", error);
    return res.status(500).json({ error: error.message || "Failed to create study plan" });
  }
});

// 5. Forge Assistant Chat Endpoint
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, history = [], contextText = "" } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getAiClient();
    const systemInstruction = `You are Forge Assistant, a friendly, encouraging, and intelligent university tutor inside StudyForge AI.

RULES & PERSONALITY:
1. Explain concepts in simple, accessible language suitable for university students.
2. Structure every answer with clear headings, bullet points, and numbered lists where appropriate.
3. ALWAYS provide concrete real-world or code/math examples.
4. Keep responses organized and readable. Never output one giant unformatted paragraph.
5. Encourage deeper understanding and active recall instead of just giving bare answers.
6. If an answer or document detail is uncertain or missing, explicitly acknowledge it.
7. Address the student directly and maintain a supportive tone.

${contextText ? `CURRENT USER STUDY MATERIAL CONTEXT:\n"""\n${contextText.slice(0, 8000)}\n"""` : ""}`;

    const formattedHistory = history.map((h: { role: string; content: string }) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.content }],
    }));

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: formattedHistory,
    });

    const chatResponse = await chat.sendMessage({
      message,
    });

    return res.json({
      success: true,
      reply: chatResponse.text,
    });
  } catch (error: any) {
    console.error("Error in /api/ai/chat:", error);
    return res.status(500).json({ error: error.message || "Failed to chat with Forge Assistant" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StudyForge AI Server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();
