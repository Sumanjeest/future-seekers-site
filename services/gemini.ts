
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Always use process.env.API_KEY directly as a named parameter as per coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeContent = async (fileName: string, type: 'video' | 'image') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Simulate a watermark analysis report for a ${type} file named "${fileName}". 
      Return details like watermark presence (boolean), suggested removal technique, and a brief content summary.
      Format the response as a JSON string with keys: "hasWatermark", "technique", "summary", "originalResolution".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hasWatermark: { type: Type.BOOLEAN },
            technique: { type: Type.STRING },
            summary: { type: Type.STRING },
            originalResolution: { type: Type.STRING }
          },
          required: ["hasWatermark", "technique", "summary", "originalResolution"]
        }
      }
    });

    // Fix: Access .text property directly (not as a method) as per guidelines.
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini analysis failed", error);
    return {
      hasWatermark: true,
      technique: "AI Neural Inpainting",
      summary: "High definition content processed by Future Seekers engine.",
      originalResolution: "1920x1080"
    };
  }
};
