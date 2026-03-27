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
  // High-Density Node Cloud bounded tightly to Chennai landmass
  for (let i = 0; i < 85; i++) {
    // Chennai bounds roughly:
    // Lat: 12.85 to 13.20 (North to South)
    // Lng: 80.15 to 80.28 (West to East Coastline)
    const lat = 12.85 + Math.random() * (13.20 - 12.85);
    const lng = 80.12 + Math.random() * (80.28 - 80.12);
    
    const traffic = 30 + Math.random() * 60;
    
    // Create organic clusters based on proximity to 3 major industrial zones
    const zones = [
        { lat: 13.16, lng: 80.26, intensity: 90 }, // Manali
        { lat: 13.08, lng: 80.27, intensity: 75 }, // George Town
        { lat: 12.98, lng: 80.22, intensity: 85 }  // Guindy
    ];
    
    let basePollution = 30 + Math.random() * 20; // Background baseline
    zones.forEach(z => {
      const dist = Math.sqrt(Math.pow(lat - z.lat, 2) + Math.pow(lng - z.lng, 2));
      // Additive Gaussian plume cluster intensity
      if (dist < 0.08) {
         basePollution += (1 - dist/0.08) * z.intensity * (0.5 + Math.random()*0.5);
      }
    });
    
    basePollution = Math.min(100, Math.max(10, basePollution));

    points.push({
      id: `hs-${i}`,
      lat,
      lng,
      traffic,
      weatherImpact: Math.random() * 100, 
      greenEffect: Math.random() * 100, 
      co2Score: 0, 
      basePollution: basePollution,
      color: basePollution > 75 ? '#ff073a' : basePollution > 45 ? '#ffaa00' : '#39ff14',
      cluster: basePollution > 75 ? 'High' : basePollution > 45 ? 'Medium' : 'Low'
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
