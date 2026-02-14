
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getDiagnosticAdvice = async (gargalo: string, empresa: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `O cliente descreveu o seguinte gargalo na empresa "${empresa}": "${gargalo}". 
      Como especialista em IA e automação, sugira em uma frase curta (máximo 150 caracteres) como a IA poderia resolver isso especificamente. 
      Foco em valor de negócio. Responda apenas a frase sugestiva.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
