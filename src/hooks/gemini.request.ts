import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Character } from "./character";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export const askGeminiAboutCharacter = async (character: Character | undefined | null) => {
  if (!character) return "No puedo opinar sobre un personaje que no existe.";

  try {
    const prompt = `Basado en los siguientes datos JSON de un personaje, escribe un párrafo
                    de 3 líneas describiéndolo de forma creativa para un fan de la ciencia
                    ficción. ${JSON.stringify(character)}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return text;
  } catch (error) {
    console.error("Error hablando con Gemini:", error);
    return "Gemini se quedó sin portal. Intenta más tarde.";
  }
};