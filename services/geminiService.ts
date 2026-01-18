import { GoogleGenAI, Type } from "@google/genai";

// Standard Vite Environment Variable Access
// Safely access env to prevent runtime crashes if import.meta.env is undefined
// We assume Netlify/Vite will inject this, but safety first.
const apiKey = (import.meta as any).env?.VITE_API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateStudyPlan = async (topic: string, goal: string, duration: string) => {
  if (!apiKey) {
    console.error("API Key is missing. Please check your Netlify Environment Variables.");
    return "Error: API Key is missing. Please configure VITE_API_KEY.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp', // Using a fast model
      contents: `Create a structured study plan for learning "${topic}". 
      Goal: ${goal}. 
      Duration available: ${duration}.
      Format the output as a simple Markdown list with weeks/days.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to generate study plan. Please try again later.";
  }
};

export const askAiAssistant = async (context: string, question: string) => {
  if (!apiKey) return "API Key is missing.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: `Context: You are a helpful teaching assistant for a course. 
      Course Content Context: ${context}
      Student Question: ${question}
      Answer clearly and concisely.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the brain. Please try again.";
  }
};

export const generateQuiz = async (topic: string) => {
   if (!apiKey) return [];

   try {
     const response = await ai.models.generateContent({
       model: 'gemini-2.0-flash-exp',
       contents: `Generate 3 multiple choice questions about "${topic}".`,
       config: {
         responseMimeType: "application/json",
         responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctIndex: { type: Type.INTEGER }
              }
            }
         }
       }
     });
     // Handle potential markdown code blocks in response
     let text = response.text || '[]';
     if (text.startsWith('```json')) {
        text = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');
     }
     return JSON.parse(text);
   } catch (error) {
     console.error("Gemini Quiz Error", error);
     return [];
   }
};

export const summarizeLesson = async (contentTitle: string) => {
  if (!apiKey) return "Summary unavailable (API Key missing).";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: `Provide a concise bullet-point summary of the key concepts typically covered in a lesson titled: "${contentTitle}" for a tech course.`,
    });
    return response.text;
  } catch (error) {
    return "Summary unavailable.";
  }
};