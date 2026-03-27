import { HfInference } from '@huggingface/inference';

const hf = new HfInference(import.meta.env.VITE_HF_TOKEN);

export interface RootCauseResult {
  label: string;
  score: number;
}

export const classifyPollutionSource = async (description: string): Promise<RootCauseResult[]> => {
  if (!import.meta.env.VITE_HF_TOKEN) {
    console.warn("HF_TOKEN missing, returning simulated ML results");
    return [
      { label: 'Vehicle Traffic', score: 0.65 },
      { label: 'Industrial Emissions', score: 0.22 },
      { label: 'Residential Burning', score: 0.13 }
    ];
  }

  try {
    const result = (await hf.zeroShotClassification({
      model: 'facebook/bart-large-mnli',
      inputs: description,
      parameters: {
        candidate_labels: ['vehicle traffic pollution', 'industrial emissions', 'residential burning']
      }
    })) as any;

    return (result.labels as string[]).map((label, index) => ({
      label: label.charAt(0).toUpperCase() + label.slice(1),
      score: (result.scores as number[])[index]
    }));
  } catch (error) {
    console.error("HF Inference Error:", error);
    return [
      { label: 'Vehicle Traffic', score: 0.65 },
      { label: 'Industrial Emissions', score: 0.22 },
      { label: 'Residential Burning', score: 0.13 }
    ];
  }
};
