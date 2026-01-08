import { GoogleGenAI } from "@google/genai";

// NOTE: In a real production app, this call would go through your backend
// to protect the API key. For this purely frontend demo, we assume the key is available.

let aiClient: GoogleGenAI | null = null;

export const initializeGemini = () => {
  const apiKey = process.env.API_KEY;
  if (apiKey) {
    aiClient = new GoogleGenAI({ apiKey });
  }
};

export const generateAIResponse = async (prompt: string, context?: string): Promise<string> => {
  if (!aiClient) {
    // Fallback if no API key is present for demo purposes
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(`[Mock AI Response] I can help you with that! You asked about: "${prompt}". Please configure a valid API_KEY in process.env to get real responses.`);
        }, 1000);
    });
  }

  try {
    const model = "gemini-3-flash-preview";
    const systemInstruction = context 
        ? `You are a helpful coding assistant in a student collaboration platform called ByteLink. 
           Current Project Context: ${context}. 
           Be concise and helpful.`
        : `You are a helpful coding assistant.`;

    const response = await aiClient.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error connecting to the AI service.";
  }
};