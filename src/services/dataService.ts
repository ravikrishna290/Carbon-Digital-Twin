import type { Hotspot, ClusterType } from '../engines/co2Calculator';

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

export interface LiveStats {
  windSpeed: number;
  windDirection: number;
  temperature: number;
  trafficCongestion: number;
  apiStatus: {
    openWeather: 'OK' | 'ERROR';
    openAq: 'OK' | 'ERROR';
    tomTom: 'OK' | 'ERROR';
  };
}

export const fetchLiveRealTimeData = async (
  currentHotspots: Hotspot[],
  isManual: boolean = false,
  manualTrafficMultiplier: number = 1.0,
  manualWindSpeed: number = 4.0
): Promise<{ hotspots: Hotspot[]; stats: LiveStats }> => {
  let centerPollution = -1;
  let centerTraffic = -1;

  // Fallbacks in case APIs fail
  let liveWindSpeed = 2.1;
  let liveWindDirection = 270;
  let liveTemperature = 30.0;
  let liveTrafficCongestion = 45.0;

  let openWeatherStatus: 'OK' | 'ERROR' = 'ERROR';
  let openAqStatus: 'OK' | 'ERROR' = 'ERROR';
  let tomTomStatus: 'OK' | 'ERROR' = 'ERROR';

  try {
    // 1. Fetch OpenWeather for Chennai (General Weather)
    const wRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${CITY_CENTER.lat}&lon=${CITY_CENTER.lng}&appid=${import.meta.env.VITE_OPENWEATHER_KEY || ''}`);
    if (wRes.ok) {
      const wData = await wRes.json();
      liveWindSpeed = wData.wind?.speed ?? 2.1;
      liveWindDirection = wData.wind?.deg ?? 270;
      liveTemperature = wData.main ? (wData.main.temp - 273.15) : 30.0;
      openWeatherStatus = 'OK';
    }
  } catch (err) {
    console.warn("Weather API limit hit, using fallback");
  }

  try {
    // 2. Fetch OpenWeather Air Pollution API
    const aqRes = await fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${CITY_CENTER.lat}&lon=${CITY_CENTER.lng}&appid=${import.meta.env.VITE_OPENWEATHER_KEY || ''}`);
    if (aqRes.ok) {
      const owData = await aqRes.json();
      if (owData.list && owData.list.length > 0) {
        const pm25 = owData.list[0].components.pm2_5;
        centerPollution = Math.min(100, Math.max(10, pm25 * 1.5)); 
        openAqStatus = 'OK';
      }
    }
  } catch (err) {
    console.warn("Air Pollution API limit hit, using fallback");
  }

  try {
    // 3. Fetch TomTom for Chennai Traffic
    const trafficRes = await fetch(`https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?point=${CITY_CENTER.lat},${CITY_CENTER.lng}&key=${import.meta.env.VITE_TOMTOM_KEY || ''}`);
    if (trafficRes.ok) {
      const tData = await trafficRes.json();
      if (tData.flowSegmentData) {
        const ratio = tData.flowSegmentData.currentSpeed / (tData.flowSegmentData.freeFlowSpeed || 1);
        liveTrafficCongestion = Math.max(0, 100 - (ratio * 100)); 
        centerTraffic = liveTrafficCongestion;
        tomTomStatus = 'OK';
      }
    }
  } catch (err) {
    console.warn("TomTom Traffic API limit hit, using fallback");
  }

  const stats: LiveStats = {
    windSpeed: liveWindSpeed,
    windDirection: liveWindDirection,
    temperature: Math.round(liveTemperature),
    trafficCongestion: Math.round(liveTrafficCongestion),
    apiStatus: {
      openWeather: openWeatherStatus,
      openAq: openAqStatus,
      tomTom: tomTomStatus
    }
  };

  const activeWindSpeed = isManual ? manualWindSpeed : liveWindSpeed;
  const activeTrafficMultiplier = isManual ? manualTrafficMultiplier : 1.0;

  // Dispersion physics modifier: higher wind speed disperses pollution
  const dispersionFactor = Math.max(0.4, Math.min(1.4, 1 - (activeWindSpeed - 4) * 0.04));

  // Physics-based fluctuation engine applied to all 80+ nodes
  const hotspots = currentHotspots.map((hs) => {
    const fluctuate = (val: number, centerVal: number, scale: number) => {
      let base = centerVal !== -1 ? (val * 0.7 + centerVal * 0.3) : val;
      let newVal = base + (Math.random() * scale - scale/2);
      return Math.max(10, Math.min(100, newVal));
    };

    const newPollutionRaw = fluctuate(hs.basePollution, centerPollution, 8);
    const newTrafficRaw = fluctuate(hs.traffic, centerTraffic, 12);
    
    const newPollution = Math.min(100, Math.max(10, newPollutionRaw * dispersionFactor));
    const newTraffic = Math.min(100, Math.max(10, newTrafficRaw * activeTrafficMultiplier));

    const cluster: ClusterType = newPollution > 75 ? 'High' : newPollution > 45 ? 'Medium' : 'Low';

    return {
      ...hs,
      basePollution: newPollution,
      traffic: newTraffic,
      cluster,
      color: newPollution > 75 ? '#ff073a' : newPollution > 45 ? '#ffaa00' : '#39ff14'
    };
  });

  return { hotspots, stats };
};
