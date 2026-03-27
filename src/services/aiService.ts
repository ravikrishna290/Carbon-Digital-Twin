import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Hotspot } from "../engines/co2Calculator";

export interface AIInsights {
  mainCauses: { cause: string; percentage: number }[];
  optimizationStrategies: string[];
  estimatedReduction: string;
  costVsImpact: string;
}

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const getAIInsights = async (hotspots: Hotspot[]): Promise<AIInsights> => {
  try {
    // Neural Engine Context
    const avgP = hotspots.reduce((acc, h) => acc + h.basePollution, 0) / hotspots.length;
    const avgT = hotspots.reduce((acc, h) => acc + h.traffic, 0) / hotspots.length;
    const criticalCount = hotspots.filter(h => h.cluster === 'High').length;

    const prompt = `
      Analyze Chennai Urban Data:
      - Avg Pollution: ${avgP.toFixed(1)}
      - Avg Traffic: ${avgT.toFixed(1)}
      - Critical Hotspots: ${criticalCount}
      
      Provide response as JSON only, no markdown:
      Provide JSON only:
      {
        "mainCauses": [{"cause": "Traffic", "percentage": 65}, {"cause": "Industry", "percentage": 25}, {"cause": "Residential", "percentage": 10}],
        "optimizationStrategies": ["Traffic optimization", "Green zones"],
        "estimatedReduction": "18%",
        "costVsImpact": "High Impact / Low Cost"
      }
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanText) as AIInsights;
  } catch (error) {
    console.warn("Gemini AI failed, using fallback", error);
    return {
      mainCauses: [{ cause: "Traffic", percentage: 65 }, { cause: "Industry", percentage: 22 }, { cause: "Residential", percentage: 13 }],
      optimizationStrategies: ["Optimize traffic signals", "EV zones", "Public transport subsidies"],
      estimatedReduction: "12-18%",
      costVsImpact: "Adjust signals (Low Cost, High Impact)"
    };
  }
};
