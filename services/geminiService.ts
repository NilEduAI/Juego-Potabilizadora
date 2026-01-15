import { GoogleGenAI } from "@google/genai";
import { StageConfig } from "../types";

const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateStageExplanation = async (stage: StageConfig): Promise<string> => {
  if (!ai) {
    console.warn("API Key not found, returning static description.");
    return stage.shortDescription;
  }

  try {
    const prompt = `
      Actúa como un guía educativo divertido para niños en un museo de ciencias.
      Explica en máximo 2 frases sencillas y emocionantes qué ocurre en la etapa de "${stage.technicalName}" de una planta potabilizadora de agua.
      Usa un tono curioso.
      La misión del jugador es: ${stage.interactionLabel}.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || stage.shortDescription;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return stage.shortDescription;
  }
};
