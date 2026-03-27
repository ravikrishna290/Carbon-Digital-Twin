import type { Hotspot } from '../engines/co2Calculator';

// Chennai Center
const CITY_CENTER = { lat: 13.0827, lng: 80.2707 };

// Major Strategic Locations for Chennai 80+ Node Grid
const KEY_LOCATIONS = [
  { name: 'T.Nagar (Traffic)', lat: 13.0418, lng: 80.2341, weight: 1.2 },
  { name: 'Manali (Industrial)', lat: 13.1667, lng: 80.2667, weight: 1.5 },
  { name: 'Ennore Port (Logistics)', lat: 13.2325, lng: 80.3247, weight: 1.4 },
  { name: 'GST Road (Corridor)', lat: 12.9171, lng: 80.1522, weight: 1.1 },
  { name: 'OMR (IT Corridor)', lat: 12.8943, lng: 80.2312, weight: 1.1 },
  { name: 'Purasaiwakkam (High Res)', lat: 13.0911, lng: 80.2522, weight: 1.0 },
  { name: 'Guindy (Industrial/Transit)', lat: 13.0067, lng: 80.2206, weight: 1.3 },
  { name: 'Velachery (Residential)', lat: 12.9790, lng: 80.2185, weight: 0.9 }
];

export const generateInitialHotspots = (): Hotspot[] => {
  const hotspots: Hotspot[] = [];
  let idCounter = 1;

  // Generate around key locations
  KEY_LOCATIONS.forEach(loc => {
    const nodesAtLoc = 8 + Math.floor(Math.random() * 5);
    for (let i = 0; i < nodesAtLoc; i++) {
        const offsetLat = (Math.random() - 0.5) * 0.02;
        const offsetLng = (Math.random() - 0.5) * 0.02;
        const pollution = 40 + (Math.random() * 40 * loc.weight);
        const traffic = 30 + (Math.random() * 50);
        
        hotspots.push({
            id: `node-${idCounter++}`,
            lat: loc.lat + offsetLat,
            lng: loc.lng + offsetLng,
            basePollution: Math.min(100, pollution),
            traffic: Math.min(100, traffic),
            weatherImpact: 50,
            greenEffect: 50,
            co2Score: 0,
            cluster: pollution > 80 ? 'High' : pollution > 50 ? 'Medium' : 'Low',
            color: pollution > 80 ? '#ff073a' : pollution > 50 ? '#ffaa00' : '#39ff14'
        });
    }
  });

  // Fill in random city-wide nodes to hit 80+
  while (hotspots.length < 85) {
      const offsetLat = (Math.random() - 0.5) * 0.15;
      const offsetLng = (Math.random() - 0.5) * 0.15;
      const pollution = 30 + (Math.random() * 40);
      
      hotspots.push({
          id: `node-${idCounter++}`,
          lat: CITY_CENTER.lat + offsetLat,
          lng: CITY_CENTER.lng + offsetLng,
          basePollution: pollution,
          traffic: 20 + (Math.random() * 40),
          weatherImpact: 50,
          greenEffect: 50,
          co2Score: 0,
          cluster: pollution > 80 ? 'High' : pollution > 50 ? 'Medium' : 'Low',
          color: pollution > 80 ? '#ff073a' : pollution > 50 ? '#ffaa00' : '#39ff14'
      });
  }

  return hotspots;
};

let rollingAverage = 50;
const SAMPLES: number[] = [];

export const detectAnomaly = (hotspots: Hotspot[]): { active: boolean; location?: { lat: number, lng: number }; value: number } => {
  if (hotspots.length === 0) return { active: false, value: 0 };
  const currentAvg = hotspots.reduce((acc, h) => acc + h.basePollution, 0) / hotspots.length;
  
  SAMPLES.push(currentAvg);
  if (SAMPLES.length > 20) SAMPLES.shift(); // Longer baseline
  rollingAverage = SAMPLES.length > 0 ? SAMPLES.reduce((a, b) => a + b, 0) / SAMPLES.length : 50;

  // Spike > 1.35x of rolling average (more sensitive)
  if (currentAvg > rollingAverage * 1.35) {
    const highest = [...hotspots].sort((a, b) => b.basePollution - a.basePollution)[0];
    return { active: true, location: { lat: highest.lat, lng: highest.lng }, value: currentAvg };
  }
  
  return { active: false, value: currentAvg };
};

export const fetchLiveRealTimeData = async (currentHotspots: Hotspot[]): Promise<Hotspot[]> => {
  let centerPollution = -1;
  let centerTraffic = -1;

  try {
    // 1. Fetch OpenWeather Air Pollution API for Chennai (No CORS issues)
    const owRes = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${CITY_CENTER.lat}&lon=${CITY_CENTER.lng}&appid=${import.meta.env.VITE_OPENWEATHER_KEY || ''}`);
    if(owRes.ok) {
        const owData = await owRes.json();
        if (owData.list && owData.list.length > 0) {
            // Map OpenWeather PM2.5 to our 0-100 scale (PM2.5 values > 75 is typically poor)
            const pm25 = owData.list[0].components.pm2_5;
            centerPollution = Math.min(100, Math.max(10, pm25 * 1.5)); 
        }
    }

    // 2. Fetch TomTom for Chennai Traffic
    const trafficRes = await fetch(`https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?point=${CITY_CENTER.lat},${CITY_CENTER.lng}&key=${import.meta.env.VITE_TOMTOM_KEY || ''}`);
    if(trafficRes.ok) {
        const tData = await trafficRes.json();
        if(tData.flowSegmentData) {
            const ratio = tData.flowSegmentData.currentSpeed / (tData.flowSegmentData.freeFlowSpeed || 1);
            centerTraffic = Math.max(0, 100 - (ratio * 100)); 
        }
    }
  } catch(err) {
      console.warn("API Error, providing simulated flux", err);
  }

  // Physics-based fluctuation engine applied to all 80+ nodes
  // Hooks into REAL-TIME API if successfully fetched, otherwise drifts
  return currentHotspots.map((hs) => {
    const fluctuate = (val: number, centerVal: number, scale: number) => {
      // If centerVal exists from Live API, bias strongly towards real-time API state
      let base = centerVal !== -1 ? (val * 0.7 + centerVal * 0.3) : val;
      let newVal = base + (Math.random() * scale - scale/2);
      return Math.max(10, Math.min(100, newVal));
    };

    const newPollution = fluctuate(hs.basePollution, centerPollution, 8);
    const newTraffic = fluctuate(hs.traffic, centerTraffic, 12);
    
    // Recalculate color based on new local pollution
    // Higher precision thresholds for the "Masterpiece" dense map
    const cluster = newPollution > 75 ? 'High' : newPollution > 45 ? 'Medium' : 'Low';

    return {
      ...hs,
      basePollution: newPollution,
      traffic: newTraffic,
      cluster,
      color: newPollution > 75 ? '#ff073a' : newPollution > 45 ? '#ffaa00' : '#39ff14'
    };
  });
};
