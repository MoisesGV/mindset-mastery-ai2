
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { MindsetCategory, AnalysisResult } from "../types";

// Always initialize GoogleGenAI using the process.env.API_KEY exactly as defined in guidelines
export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY as string });
};

export const generateDynamicAnalysis = async (
  score: number, 
  category: MindsetCategory,
  pointDistribution: string
): Promise<AnalysisResult> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analiza este resultado de un test de mentalidad. 
    Puntos: ${score}/60. 
    Categoría: ${category}. 
    Distribución (3pts, 2pts, 1pt): ${pointDistribution}.
    
    Genera un análisis profundo pero directo y 'brutal' siguiendo este formato JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          narrative: { type: Type.STRING, description: "Un análisis psicológico detallado del patrón detectado." },
          actionPlan: { type: Type.STRING, description: "Un plan de acción de 3 pasos para mejorar esta semana." },
          brutalTruth: { type: Type.STRING, description: "Una sola frase impactante y directa que resume su situación actual." }
        },
        required: ["narrative", "actionPlan", "brutalTruth"]
      }
    }
  });

  // Directly access .text property from GenerateContentResponse
  const data = JSON.parse(response.text || '{}');
  
  // Counts are handled outside but passed back for full object
  return {
    score,
    category,
    narrative: data.narrative || '',
    actionPlan: data.actionPlan || '',
    brutalTruth: data.brutalTruth || '',
    p3Count: 0, p2Count: 0, p1Count: 0 // Will be populated in the component
  };
};

export const generateMindsetVisualization = async (category: MindsetCategory, size: "1K" | "2K" | "4K"): Promise<string> => {
  /**
   * Creating a new GoogleGenAI instance right before the call ensures the latest
   * API key from the aistudio selection dialog is used.
   */
  const ai = getGeminiClient();
  const prompt = `A cinematic, high-detailed conceptual 3D art representation of a ${category} mindset. 
    If Growth: vibrant neon roots, expansive cosmic neurons, golden light, architectural complexity. 
    If Fixed: dark crystalline structures, locked metallic geometric shapes, cold blue lighting, rigid patterns. 
    If Mixed: a transition between stone and liquid light, breaking barriers. 
    Hyper-realistic, 8k, abstract masterpiece.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
        imageSize: size
      }
    },
  });

  let imageUrl = '';
  // Iterate through parts as the image may not be the first part in nano banana series models
  if (response.candidates?.[0]?.content?.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
  }
  return imageUrl;
};
