export type ClusterType = 'High' | 'Medium' | 'Low';

export interface Hotspot {
  id: string;
  lat: number;
  lng: number;
  basePollution: number;
  traffic: number;
  weatherImpact: number;
  greenEffect: number;
  co2Score: number;
  cluster: ClusterType;
  color: string;
}

export type InterventionType = 'CaptureUnit' | 'VerticalGarden' | 'Biofilter';

export interface Intervention {
  id: string;
  type: InterventionType;
  lat: number;
  lng: number;
}

export const INTERVENTION_SPECS = {
  CaptureUnit: { name: 'Roadside Capture Unit', radius: 0.015, reduction: 35, color: '#00f3ff' },
  VerticalGarden: { name: 'Vertical Garden Walls', radius: 0.030, reduction: 18, color: '#39ff14' },
  Biofilter: { name: 'Algae Biofilters', radius: 0.020, reduction: 22, color: '#fff01f' },
};

// Calculate distance between two lat/lng points
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  return Math.sqrt(Math.pow(lat1 - lat2, 2) + Math.pow(lon1 - lon2, 2));
};

export const calculateCO2 = (
  pollution: number,
  traffic: number,
  weatherImpact: number,
  greenEffect: number,
  lat: number,
  lng: number,
  interventions: Intervention[]
): number => {
  let score = pollution * 0.4 + traffic * 0.4 + weatherImpact * 0.2 - greenEffect * 0.2;
  
  // Apply Interventions Mitigation with Global Radius
  interventions.forEach(inv => {
    const spec = INTERVENTION_SPECS[inv.type];
    const dist = getDistance(lat, lng, inv.lat, inv.lng);
    if (dist < spec.radius) {
      // Linear falloff of effect based on distance
      const effect = spec.reduction * (1 - (dist / spec.radius));
      score -= effect;
    }
  });

  if (score < 0) score = 0;
  if (score > 100) score = 100;
  return Math.round(score);
};

export const determineCluster = (score: number): ClusterType => {
  if (score >= 65) return 'High';
  if (score >= 40) return 'Medium';
  return 'Low';
};

export const getClusterColor = (cluster: ClusterType): string => {
  if (cluster === 'High') return '#ff073a'; 
  if (cluster === 'Medium') return '#ffaa00'; 
  return '#39ff14'; 
};

export const getCarbonScoreGrade = (avgScore: number): string => {
  if (avgScore < 30) return 'A';
  if (avgScore < 45) return 'B';
  if (avgScore < 60) return 'C';
  if (avgScore < 75) return 'D';
  return 'F';
};
