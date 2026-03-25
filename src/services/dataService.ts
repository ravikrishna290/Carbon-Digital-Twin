import { calculateCO2, determineCluster, getClusterColor } from '../engines/co2Calculator';
import type { Hotspot, Intervention } from '../engines/co2Calculator';

// Chennai Center
const CITY_CENTER = { lat: 13.0827, lng: 80.2707 };

export const generateInitialHotspots = (): Hotspot[] => {
  const points: Hotspot[] = [];
  let idCounter = 0;
  
  // Create 55 organically scattered data nodes
  while(points.length < 55) {
    // Random angle and distance for a circular spread
    const angle = Math.random() * Math.PI * 2;
    const r = 0.08 * Math.sqrt(Math.random()); // Max radius ~8km, uniform within circle

    const lat = CITY_CENTER.lat + r * Math.sin(angle);
    const lng = CITY_CENTER.lng + r * Math.cos(angle);
    
    // Chennai Geography Constraint: The Bay of Bengal is to the immediate East. 
    // We reject any points that fall into the water based on the rough coastline slope.
    const coastLineLng = 80.29 + (lat - 13.0827) * 0.2; 
    if (lng > coastLineLng) continue; // Drop nodes that land in the ocean
    
    const basePollution = 50 + Math.random() * 40; 
    const traffic = 50 + Math.random() * 45; 
    const weatherImpact = 20 + Math.random() * 15; 
    const greenEffect = 10 + Math.random() * 20;

    const co2Score = calculateCO2(basePollution, traffic, weatherImpact, greenEffect, lat, lng, []);
    const cluster = determineCluster(co2Score);
    
    points.push({
      id: `chn-${idCounter++}`,
      lat,
      lng,
      basePollution,
      traffic,
      weatherImpact,
      greenEffect,
      co2Score,
      cluster,
      color: getClusterColor(cluster)
    });
  }
  return points;
};

export const fetchLiveRealTimeData = async (currentHotspots: Hotspot[], interventions: Intervention[]): Promise<Hotspot[]> => {
  let centerWeather = 25;
  let centerPollution = -1;
  let centerTraffic = -1;

  try {
    // 1. Fetch OpenWeather for Chennai
    const wRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${CITY_CENTER.lat}&lon=${CITY_CENTER.lng}&appid=${import.meta.env.VITE_OPENWEATHER_KEY}`);
    if(wRes.ok) {
        const wData = await wRes.json();
        const tempC = wData.main.temp - 273.15;
        // High temp or low wind traps pollution (Chennai is typically 30C+)
        centerWeather = Math.max(0, (tempC > 30 ? 25 : 10) + (wData.wind.speed < 3 ? 15 : 0));
    }

    // 2. Fetch OpenAQ for Chennai
    const aqRes = await fetch(`https://api.openaq.org/v2/latest?coordinates=${CITY_CENTER.lat},${CITY_CENTER.lng}&radius=25000&limit=1`, {
        headers: { "X-API-Key": import.meta.env.VITE_OPENAQ_KEY }
    });
    if(aqRes.ok) {
        const aqData = await aqRes.json();
        if (aqData.results && aqData.results.length > 0) {
            const pm = aqData.results[0].measurements.find((m: any) => m.parameter.includes('pm25') || m.parameter.includes('pm10'));
            if (pm) centerPollution = Math.min(100, Math.max(10, pm.value)); 
        }
    }

    // 3. TomTom Traffic for Chennai
    const trafficRes = await fetch(`https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?point=${CITY_CENTER.lat},${CITY_CENTER.lng}&key=${import.meta.env.VITE_TOMTOM_KEY}`);
    if(trafficRes.ok) {
        const tData = await trafficRes.json();
        if(tData.flowSegmentData) {
            const ratio = tData.flowSegmentData.currentSpeed / (tData.flowSegmentData.freeFlowSpeed || 1);
            centerTraffic = Math.max(0, 100 - (ratio * 100)); 
        }
    }
  } catch(err) {
      console.warn("API limit hit, continuing with organic flux");
  }

  // Dispersion Physics Array
  return currentHotspots.map((hs) => {
    const fluctuate = (val: number, centerVal: number, scale: number) => {
      let base = centerVal !== -1 ? (val * 0.6 + centerVal * 0.4) : val;
      let newVal = base + (Math.random() * scale - scale/2);
      return Math.max(0, Math.min(100, newVal));
    };

    const newPollution = fluctuate(hs.basePollution, centerPollution, 12);
    const newTraffic = fluctuate(hs.traffic, centerTraffic, 20); // Traffic is dynamic block by block
    const newWeather = fluctuate(hs.weatherImpact, centerWeather, 5);

    const co2Score = calculateCO2(newPollution, newTraffic, newWeather, hs.greenEffect, hs.lat, hs.lng, interventions);
    const cluster = determineCluster(co2Score);

    return {
      ...hs,
      basePollution: newPollution,
      traffic: newTraffic,
      weatherImpact: newWeather,
      co2Score,
      cluster,
      color: getClusterColor(cluster)
    };
  });
};
