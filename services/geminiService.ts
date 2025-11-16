
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY not found in environment variables. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getWeeklyUpdate = async (week: number): Promise<{ baby: string; mom: string }> => {
  if (!API_KEY) {
    return {
      baby: `Informações sobre o desenvolvimento do bebê na semana ${week} estarão disponíveis em breve.`,
      mom: `Dicas e cuidados para a mamãe na semana ${week} estarão disponíveis em breve.`
    };
  }
  
  try {
    const prompt = `Gere um texto curto, afetuoso e informativo para uma gestante na semana ${week} de gravidez. Separe em duas partes: "O que acontece com o bebê:" e "O que acontece com a mamãe:". Use uma linguagem fácil de entender, como se fosse uma amiga conversando. Foque nos principais desenvolvimentos da semana.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    const text = response.text;
    
    const babyMatch = text.match(/O que acontece com o bebê:([\s\S]*?)O que acontece com a mamãe:/);
    const momMatch = text.match(/O que acontece com a mamãe:([\s\S]*)/);

    const babyText = babyMatch ? babyMatch[1].trim() : 'Não foi possível carregar as informações do bebê.';
    const momText = momMatch ? momMatch[1].trim() : 'Não foi possível carregar as informações da mamãe.';

    return { baby: babyText, mom: momText };
  } catch (error) {
    console.error("Error fetching weekly update from Gemini:", error);
    return {
      baby: `Estamos com dificuldade para carregar as novidades do seu bebê para a semana ${week}. Tente novamente mais tarde.`,
      mom: `Estamos com dificuldade para carregar as dicas para a mamãe na semana ${week}. Tente novamente mais tarde.`
    };
  }
};
