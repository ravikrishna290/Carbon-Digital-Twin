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
  CaptureUnit: { name: 'Roadside Capture Unit', radius: 0.015, reduction: 35, color: '#00f3ff', efficiency: 0.05 },
  VerticalGarden: { name: 'Vertical Garden Walls', radius: 0.030, reduction: 18, color: '#39ff14', efficiency: 0.03 },
  Biofilter: { name: 'Algae Biofilters', radius: 0.020, reduction: 22, color: '#fff01f', efficiency: 0.04 },
};

export const generateChennaiHotspots = (): Hotspot[] => {
  const points: Hotspot[] = [];
  const BASE_LAT = 13.0827;
  const BASE_LNG = 80.2707;
  
  // High-Density Node Cloud (80+ Nodes)
  for (let i = 0; i < 85; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 0.15; // wide coverage for Chennai
    const lat = BASE_LAT + Math.cos(angle) * radius;
    const lng = BASE_LNG + Math.sin(angle) * radius;
    
    const traffic = Math.random() * 100;
    const basePollution = 40 + Math.random() * 60;
    
    // Cubic Falloff Simulation for organic blobs
    const distanceToCenter = Math.sqrt(Math.pow(lat - BASE_LAT, 2) + Math.pow(lng - BASE_LNG, 2));
    const falloff = Math.max(0, 1 - Math.pow(distanceToCenter / 0.15, 3));
    const pollutionValue = basePollution * falloff;

    points.push({
      id: `hs-${i}`,
      lat,
      lng,
      traffic,
      weatherImpact: Math.random() * 100, // Placeholder
      greenEffect: Math.random() * 100, // Placeholder
      co2Score: 0, // Will be calculated later
      basePollution: pollutionValue,
      color: pollutionValue > 80 ? '#ff073a' : pollutionValue > 50 ? '#ffaa00' : '#39ff14',
      cluster: pollutionValue > 80 ? 'High' : pollutionValue > 50 ? 'Medium' : 'Low'
    });
  }
  return points;
};

export const calculateMitigation = (hotspots: Hotspot[], interventions: Intervention[]): Hotspot[] => {
  return hotspots.map(hs => {
    let reduction = 0;
    interventions.forEach(inv => {
      const distance = Math.sqrt(Math.pow(hs.lat - inv.lat, 2) + Math.pow(hs.lng - inv.lng, 2));
      const spec = INTERVENTION_SPECS[inv.type];
      
      // Mitigation "Crater" Logic - Higher reduction if closer
      if (distance < 0.01) { // ~1km radius
        const intensity = 1 - (distance / 0.01);
        reduction += spec.efficiency * intensity;
      }
    });

    const newPollution = Math.max(10, hs.basePollution * (1 - reduction));
    return {
      ...hs,
      basePollution: newPollution,
      color: newPollution > 80 ? '#ff073a' : newPollution > 50 ? '#ffaa00' : '#39ff14',
      cluster: newPollution > 80 ? 'High' : newPollution > 50 ? 'Medium' : 'Low'
    };
  });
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
