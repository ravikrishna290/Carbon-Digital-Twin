export interface RouteCoordinate {
  lat: number;
  lng: number;
}

export interface RouteOption {
  name: string;
  type: 'eco' | 'fastest' | 'balanced';
  distance: number;
  duration: number;
  co2: number;
  greeneryScore: number;
  path: RouteCoordinate[];
  description: string;
}

export const ROUTE_LOCATIONS = [
  { name: 'T.Nagar (Shopping/Transit Hub)', lat: 13.0418, lng: 80.2341 },
  { name: 'Manali (Industrial Zone)', lat: 13.1667, lng: 80.2667 },
  { name: 'Ennore Port (Logistics)', lat: 13.2325, lng: 80.3247 },
  { name: 'GST Road (Southern Gateway)', lat: 12.9171, lng: 80.1522 },
  { name: 'OMR (IT Corridor)', lat: 12.8943, lng: 80.2312 },
  { name: 'Purasaiwakkam (High Density Res)', lat: 13.0911, lng: 80.2522 },
  { name: 'Guindy (Industrial/Transit)', lat: 13.0067, lng: 80.2206 },
  { name: 'Velachery (Residential Corridor)', lat: 12.9790, lng: 80.2185 },
  { name: 'Marina Beach (Ecology/Tourism)', lat: 13.0475, lng: 80.2824 },
  { name: 'Koyambedu (CMBT / Transit Hub)', lat: 13.0692, lng: 80.2046 },
  { name: 'Central Station (Railway Hub)', lat: 13.0822, lng: 80.2755 },
  { name: 'Adyar (Residential/Green Belt)', lat: 13.0012, lng: 80.2565 },
  { name: 'Besant Nagar (Coastal Corridor)', lat: 12.9975, lng: 80.2676 },
  { name: 'Ambattur (Industrial Estate)', lat: 13.1143, lng: 80.1548 },
  { name: 'Tambaram (Suburban Hub)', lat: 12.9229, lng: 80.1274 },
  { name: 'Perambur (Loco/Residential)', lat: 13.1097, lng: 80.2452 },
  { name: 'Mylapore (Heritage/Culture Zone)', lat: 13.0330, lng: 80.2685 },
  { name: 'ECR (East Coast Road Corridor)', lat: 12.9492, lng: 80.2444 }
];

const interpolatePath = (start: RouteCoordinate, end: RouteCoordinate, perturbation: number): RouteCoordinate[] => {
  const steps = 14;
  const path: RouteCoordinate[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let lat = start.lat + (end.lat - start.lat) * t;
    let lng = start.lng + (end.lng - start.lng) * t;
    
    if (i > 0 && i < steps) {
      const angle = Math.atan2(end.lat - start.lat, end.lng - start.lng);
      const perpAngle = angle + Math.PI / 2;
      const offsetScale = Math.sin(t * Math.PI) * perturbation;
      lat += Math.cos(perpAngle) * offsetScale;
      lng += Math.sin(perpAngle) * offsetScale;
    }
    
    path.push({ lat, lng });
  }
  return path;
};

const fetchTomTomRoute = async (
  start: RouteCoordinate,
  end: RouteCoordinate,
  routeType: 'eco' | 'fastest' | 'shortest',
  apiKey: string
): Promise<{ distance: number; duration: number; path: RouteCoordinate[]; delay: number } | null> => {
  if (!apiKey) return null;
  try {
    const url = `https://api.tomtom.com/routing/1/calculateRoute/${start.lat},${start.lng}:${end.lat},${end.lng}/json?key=${apiKey}&routeType=${routeType}&traffic=true&travelMode=car`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.routes && data.routes.length > 0) {
      const route = data.routes[0];
      const summary = route.summary;
      const points = route.legs[0].points.map((pt: any) => ({
        lat: pt.latitude,
        lng: pt.longitude
      }));
      return {
        distance: summary.lengthInMeters / 1000,
        duration: summary.travelTimeInSeconds / 60,
        delay: summary.trafficDelayInSeconds || 0,
        path: points
      };
    }
  } catch (err) {
    console.warn(`TomTom routing fetch error for ${routeType}:`, err);
  }
  return null;
};

export const calculateRoutes = async (
  startName: string,
  endName: string,
  trafficMultiplier: number = 1.0,
  tomtomApiKey: string = ""
): Promise<RouteOption[]> => {
  const startLoc = ROUTE_LOCATIONS.find(l => l.name === startName);
  const endLoc = ROUTE_LOCATIONS.find(l => l.name === endName);

  if (!startLoc || !endLoc) return [];

  // Query TomTom Routing API in parallel
  const [tomtomEco, tomtomFastest, tomtomBalanced] = await Promise.all([
    fetchTomTomRoute(startLoc, endLoc, 'eco', tomtomApiKey),
    fetchTomTomRoute(startLoc, endLoc, 'fastest', tomtomApiKey),
    fetchTomTomRoute(startLoc, endLoc, 'shortest', tomtomApiKey)
  ]);

  // Fallback distance and path generator in case TomTom fails
  const latDiff = endLoc.lat - startLoc.lat;
  const lngDiff = endLoc.lng - startLoc.lng;
  const straightDist = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 111;

  // 1. Eco-Friendly Route
  const ecoDist = tomtomEco ? tomtomEco.distance : straightDist * 1.25;
  const ecoDuration = tomtomEco ? tomtomEco.duration : (ecoDist * 1.8 * Math.max(0.7, trafficMultiplier * 0.75));
  const ecoCO2 = ecoDist * 0.12 * Math.max(0.6, trafficMultiplier * 0.7) * (tomtomEco ? (1 - (tomtomEco.delay / (tomtomEco.duration * 60 || 1)) * 0.3) : 1);
  const ecoPath = tomtomEco ? tomtomEco.path : interpolatePath(startLoc, endLoc, -0.012);

  // 2. Fastest Route (Direct highway)
  const fastDist = tomtomFastest ? tomtomFastest.distance : straightDist * 1.05;
  const fastDuration = tomtomFastest ? tomtomFastest.duration : (fastDist * 2.6 * trafficMultiplier);
  const fastCO2 = fastDist * 0.24 * trafficMultiplier * (tomtomFastest ? (1 + (tomtomFastest.delay / (tomtomFastest.duration * 60 || 1)) * 1.5) : 1);
  const fastPath = tomtomFastest ? tomtomFastest.path : interpolatePath(startLoc, endLoc, 0.015);

  // 3. Balanced Route
  const balDist = tomtomBalanced ? tomtomBalanced.distance : straightDist * 1.15;
  const balDuration = tomtomBalanced ? tomtomBalanced.duration : (balDist * 2.1 * trafficMultiplier);
  const balCO2 = balDist * 0.18 * trafficMultiplier;
  const balPath = tomtomBalanced ? tomtomBalanced.path : interpolatePath(startLoc, endLoc, 0.002);

  return [
    {
      name: 'Eco-Friendly Corridor',
      type: 'eco',
      distance: parseFloat(ecoDist.toFixed(1)),
      duration: Math.round(ecoDuration),
      co2: parseFloat(ecoCO2.toFixed(1)),
      greeneryScore: 88,
      path: ecoPath,
      description: tomtomEco 
        ? `Live TomTom Route optimized for fuel efficiency. Traffic delays: ${Math.round(tomtomEco.delay / 60)} mins.`
        : 'Optimized via low-density streets and high canopy tree belts (Adyar & Guindy margins). Smooth traffic flow.'
    },
    {
      name: 'Direct Transit Highway',
      type: 'fastest',
      distance: parseFloat(fastDist.toFixed(1)),
      duration: Math.round(fastDuration),
      co2: parseFloat(fastCO2.toFixed(1)),
      greeneryScore: 24,
      path: fastPath,
      description: tomtomFastest
        ? `Direct expressway routing. Traffic delay: ${Math.round(tomtomFastest.delay / 60)} mins. High stop-and-go carbon cost.`
        : 'Standard expressway connection. Highly direct but suffers from arterial gridlocks and concrete heat trapping.'
    },
    {
      name: 'Secondary Arterial Link',
      type: 'balanced',
      distance: parseFloat(balDist.toFixed(1)),
      duration: Math.round(balDuration),
      co2: parseFloat(balCO2.toFixed(1)),
      greeneryScore: 55,
      path: balPath,
      description: tomtomBalanced
        ? `Alternative route via secondary streets. Traffic delay: ${Math.round(tomtomBalanced.delay / 60)} mins.`
        : 'Intermediate ring road alignment with moderate traffic levels and moderate tree cover.'
    }
  ];
};
