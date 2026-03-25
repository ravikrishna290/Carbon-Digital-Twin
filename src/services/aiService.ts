import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Hotspot } from "../engines/co2Calculator";

const apiKey = import.meta.env.VITE_GEMINI_KEY || "";
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export interface AIInsights {
  mainCauses: { cause: string; percentage: number }[];
  optimizationStrategies: string[];
  estimatedReduction: string;
  costVsImpact: string;
}

export const getAIInsights = async (hotspots: Hotspot[]): Promise<AIInsights> => {
  try {
    if(!genAI) throw new Error("No Gemini key");

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    // Calculate averages to give context to the AI
    const avgPollution = hotspots.reduce((acc, h) => acc + h.basePollution, 0) / hotspots.length;
    const avgTraffic = hotspots.reduce((acc, h) => acc + h.traffic, 0) / hotspots.length;
    const avgWeather = hotspots.reduce((acc, h) => acc + h.weatherImpact, 0) / hotspots.length;
    const highHotspots = hotspots.filter(h => h.cluster === 'High').length;

    const prompt = `
      Analyze this real-time city environmental data:
      - Average Base Pollution: ${avgPollution.toFixed(2)}
      - Average Traffic Density: ${avgTraffic.toFixed(2)}
      - Average Weather Impact: ${avgWeather.toFixed(2)}
      - Number of Critical High CO2 Hotspots: ${highHotspots}
      
      Provide a response exactly in the following JSON format without Markdown formatting or fences:
      {
        "mainCauses": [
          {"cause": "Traffic", "percentage": 65},
          {"cause": "Industry", "percentage": 25},
          {"cause": "Residential", "percentage": 10}
        ],
        "optimizationStrategies": ["Implement congestion charge", "Increase green zones"],
        "estimatedReduction": "15%",
        "costVsImpact": "Implement smart traffic lights (Low Cost, High Impact)"
      }
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanText) as AIInsights;
  } catch (error) {
    console.warn("Gemini AI failed, using fallback insights", error);
    return {
      mainCauses: [
        { cause: "Traffic", percentage: 65 },
        { cause: "Industry", percentage: 22 },
        { cause: "Residential", percentage: 13 }
      ],
      optimizationStrategies: [
        "Optimize traffic light patterns",
        "Deploy EV only zones in high spots",
        "Subsidize public transport during peak hours"
      ],
      estimatedReduction: "12 - 18%",
      costVsImpact: "Adjust traffic signals (Low Cost, High Impact)"
    };
  }
};
