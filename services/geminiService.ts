
import { GoogleGenAI } from "@google/genai";

export const generateContentFromPrompt = async (prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
       config: {
        systemInstruction: "You are a content writer for a caregiving organization's website. Your tone should be warm, empathetic, professional, and reassuring. Generate content based on the user's prompt.",
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    if (error instanceof Error) {
        return `An error occurred: ${error.message}`;
    }
    return "An unknown error occurred while generating content.";
  }
};
