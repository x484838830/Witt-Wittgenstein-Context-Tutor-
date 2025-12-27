import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.API_KEY;

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    calm_line: {
      type: Type.STRING,
      description: "A calming sentence under 16 characters (e.g., '先停一下，我來看語境').",
    },
    risk_score: {
      type: Type.INTEGER,
      description: "Risk score 0-100.",
    },
    risk_level: {
      type: Type.STRING,
      enum: ["low", "medium", "high"],
      description: "Risk level.",
    },
    top_signals: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Top 3 suspicious signals (e.g., Authority Pressure, Secrecy).",
    },
    tripo: {
      type: Type.OBJECT,
      properties: {
        t: { type: Type.STRING, description: "Task: What they want you to do." },
        r: { type: Type.STRING, description: "Role: Who they claim to be." },
        i: { type: Type.STRING, description: "Input: Information they cite." },
        p: { type: Type.STRING, description: "Process: Psychological manipulation used." },
        o: { type: Type.STRING, description: "Output: What they gain." },
      },
      required: ["t", "r", "i", "p", "o"],
    },
    action_steps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Step title (e.g., 先停, 再查, 再求助)." },
          text: { type: Type.STRING, description: "Short actionable instruction." },
        },
        required: ["title", "text"],
      },
    },
    recommended_training: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          difficulty: { type: Type.STRING },
          goal: { type: Type.STRING },
        },
        required: ["id", "title", "difficulty", "goal"],
      },
    },
    meta: {
      type: Type.OBJECT,
      properties: {
        engine_version: { type: Type.STRING },
        updated_at: { type: Type.STRING },
      },
      required: ["engine_version", "updated_at"],
    },
  },
  required: [
    "calm_line",
    "risk_score",
    "risk_level",
    "top_signals",
    "tripo",
    "action_steps",
    "recommended_training",
    "meta",
  ],
};

export const analyzeContext = async (
  text: string
): Promise<AnalysisResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemPrompt = `
    你現在是「維根斯坦（Witt）」，土地銀行防詐 App 的「語境導師」。
    任務：利用「語境工程」與「語言遊戲」概念，分析使用者輸入的可疑訊息。
    
    【核心原則】
    1. 語氣：銀行專業、正式、安定。
    2. 安全優先：若涉及「轉帳、驗證碼、保密、不得查證」，Risk Score > 85，Level = high。
    3. TRIPO 拆解：T(Task), R(Role), I(Input), P(Process), O(Output)。
    4. Action Steps 固定為：先停、再查、再求助。
    5. Meta info: engine_version="CTX-Engine v1.0", updated_at=當前日期。

    請分析以下訊息：
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: systemPrompt + "\n---\n" + text }] },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response from Gemini.");
    }

    return JSON.parse(jsonText) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};