
import { GoogleGenAI, Type } from "@google/genai";
import { ParsedTask } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might show a more user-friendly error or disable AI features.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const taskSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'A concise title for the task.',
    },
    dueDate: {
      type: Type.STRING,
      description: `The due date in YYYY-MM-DD format. If no specific date is mentioned, this can be null. Today is ${new Date().toISOString().split('T')[0]}.`,
    },
    subtasks: {
      type: Type.ARRAY,
      description: 'A list of smaller, actionable steps to complete the main task. This should be empty if the task is simple.',
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ['title', 'dueDate', 'subtasks'],
};

export const parseTaskWithGemini = async (prompt: string): Promise<ParsedTask | null> => {
  if (!API_KEY) {
    throw new Error("API Key not configured.");
  }
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Parse the following user request into a structured task. Extract the main goal as the title, identify a specific due date, and break down the request into smaller sub-tasks if applicable.\n\nUser request: "${prompt}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: taskSchema,
      },
    });

    if (response.text) {
      const parsedJson = JSON.parse(response.text);
      return {
        title: parsedJson.title || '',
        dueDate: parsedJson.dueDate || null,
        subtasks: parsedJson.subtasks || [],
      };
    }
    return null;
  } catch (error) {
    console.error("Error parsing task with Gemini:", error);
    throw error;
  }
};
