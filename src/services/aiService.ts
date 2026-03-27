import type { Hotspot } from "../engines/co2Calculator";

export interface AIInsights {
  mainCauses: { cause: string; percentage: number }[];
  optimizationStrategies: string[];
  estimatedReduction: string;
  costVsImpact: string;
}

export const getAIInsights = async (hotspots: Hotspot[]): Promise<AIInsights> => {
  try {
    const response = await fetch('http://localhost:8000/api/ai/insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(hotspots)
    });
    
    if (response.ok) {
      return await response.json();
    }
    throw new Error("Backend AI Insight failed");
  } catch (error) {
    console.warn("Python Backend failed, using local fallback", error);
    // Local fallback logic...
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
