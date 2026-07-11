import React, { useState, useEffect, useRef } from 'react';
import { APIProvider, Map, Marker, useMap } from '@vis.gl/react-google-maps';
import { Navigation, Trees, Clock, Compass } from 'lucide-react';
import { calculateRoutes, ROUTE_LOCATIONS } from '../engines/routingEngine';
import type { RouteOption, RouteCoordinate } from '../engines/routingEngine';
import { SpotlightCard } from './SpotlightCard';
import { ShinyText } from './ShinyText';
import { AnimatedButton } from './AnimatedButton';
import * as Cesium from 'cesium';

// Google Maps Polyline React Helper
interface PolylineHelperProps {
  path: RouteCoordinate[];
  strokeColor: string;
  strokeOpacity: number;
  strokeWeight: number;
}

const PolylineHelper: React.FC<PolylineHelperProps> = ({ path, strokeColor, strokeOpacity, strokeWeight }) => {
  const map = useMap();
  const polylineRef = useRef<any>(null);

  useEffect(() => {
    if (!map || path.length === 0) return;

    // Convert coords to Google format
    const googlePath = path.map(pt => ({ lat: pt.lat, lng: pt.lng }));

    // Remove existing polyline if any
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
    }

    polylineRef.current = new (window as any).google.maps.Polyline({
      path: googlePath,
      strokeColor,
      strokeOpacity,
      strokeWeight,
      map
    });

    return () => {
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
      }
    };
  }, [map, path, strokeColor, strokeOpacity, strokeWeight]);

  return null;
};

interface RoutePlannerPageProps {
  onClose: () => void;
  trafficMultiplier?: number;
}

export const RoutePlannerPage: React.FC<RoutePlannerPageProps> = ({ onClose, trafficMultiplier = 1.0 }) => {
  const [startPlace, setStartPlace] = useState(ROUTE_LOCATIONS[6].name); // Default: Guindy
  const [endPlace, setEndPlace] = useState(ROUTE_LOCATIONS[4].name); // Default: OMR
  const [routes, setRoutes] = useState<RouteOption[]>([]);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D');
  
  const cesiumContainerRef = useRef<HTMLDivElement>(null);
  const cesiumViewerRef = useRef<Cesium.Viewer | null>(null);
  const cesiumEntitiesRef = useRef<Cesium.Entity[]>([]);

  const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY || "";

  // Compute routes when selections change
  useEffect(() => {
    let active = true;
    const tomtomKey = import.meta.env.VITE_TOMTOM_KEY || "";

    const loadRoutes = async () => {
      if (startPlace && endPlace) {
        const calculated = await calculateRoutes(startPlace, endPlace, trafficMultiplier, tomtomKey);
        if (active) {
          setRoutes(calculated);
          setSelectedRouteIndex(0); // Reset to first option (Eco)
        }
      }
    };

    loadRoutes();
    return () => {
      active = false;
    };
  }, [startPlace, endPlace, trafficMultiplier]);

  // Update 3D Cesium View
  useEffect(() => {
    if (viewMode === '3D' && cesiumViewerRef.current && routes.length > 0) {
      const viewer = cesiumViewerRef.current;
      
      // Clear previous entities
      cesiumEntitiesRef.current.forEach(e => viewer.entities.remove(e));
      cesiumEntitiesRef.current = [];

      routes.forEach((rt, idx) => {
        const isSelected = idx === selectedRouteIndex;
        const color = rt.type === 'eco' 
          ? Cesium.Color.CHARTREUSE 
          : rt.type === 'fastest' 
            ? Cesium.Color.RED 
            : Cesium.Color.ORANGE;

        const polylineDegrees: number[] = [];
        rt.path.forEach(pt => {
          polylineDegrees.push(pt.lng, pt.lat);
        });

        // Add 3D polyline pathway
        const lineEntity = viewer.entities.add({
          polyline: {
            positions: Cesium.Cartesian3.fromDegreesArray(polylineDegrees),
            width: isSelected ? 6.0 : 3.0,
            material: isSelected 
              ? color.withAlpha(0.9) 
              : color.withAlpha(0.25),
            clampToGround: true
          }
        });
        cesiumEntitiesRef.current.push(lineEntity);

        // Add labels for start/end
        if (isSelected && rt.path.length > 0) {
          const startPt = rt.path[0];
          const endPt = rt.path[rt.path.length - 1];

          const startLabel = viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(startPt.lng, startPt.lat, 100),
            label: {
              text: 'START',
              font: 'bold 10px Inter, sans-serif',
              showBackground: true,
              backgroundColor: Cesium.Color.DARKGREEN,
              pixelOffset: new Cesium.Cartesian2(0, -10)
            }
          });
          const endLabel = viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(endPt.lng, endPt.lat, 100),
            label: {
              text: 'END HUB',
              font: 'bold 10px Inter, sans-serif',
              showBackground: true,
              backgroundColor: Cesium.Color.DARKCYAN,
              pixelOffset: new Cesium.Cartesian2(0, -10)
            }
          });
          cesiumEntitiesRef.current.push(startLabel, endLabel);
        }
      });

      // Fly camera to midpoint
      if (routes[selectedRouteIndex]) {
        const activeRoute = routes[selectedRouteIndex];
        const midIdx = Math.floor(activeRoute.path.length / 2);
        const midPt = activeRoute.path[midIdx];
        viewer.camera.flyTo({
          destination: Cesium.Cartesian3.fromDegrees(midPt.lng, midPt.lat, 12000),
          orientation: { heading: 0, pitch: Cesium.Math.toRadians(-60) }
        });
      }
    }
  }, [viewMode, routes, selectedRouteIndex]);

  // Init Cesium
  useEffect(() => {
    if (viewMode === '3D' && cesiumContainerRef.current && !cesiumViewerRef.current) {
      const initCesium = async () => {
        if (!cesiumContainerRef.current) return;
        const baseLayer = new Cesium.ImageryLayer(
          new Cesium.UrlTemplateImageryProvider({
            url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
            subdomains: ['a', 'b', 'c', 'd']
          })
        );
        let viewer: Cesium.Viewer;
        try {
          viewer = new Cesium.Viewer(cesiumContainerRef.current, {
            baseLayer,
            animation: false,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            infoBox: false,
            sceneModePicker: false,
            selectionIndicator: false,
            navigationHelpButton: false,
            scene3DOnly: true
          });
        } catch (e) {
          console.error(e);
          return;
        }

        try {
          const terrain = await Cesium.createWorldTerrainAsync();
          viewer.scene.terrainProvider = terrain;
        } catch (err) {}

        Cesium.createGooglePhotorealistic3DTileset({
          key: googleApiKey
        }).then(tileset => {
          viewer.scene.primitives.add(tileset);
        }).catch(() => {});

        cesiumViewerRef.current = viewer;
      };
      initCesium();
    }
    return () => {
      if (cesiumViewerRef.current) {
        cesiumViewerRef.current.destroy();
        cesiumViewerRef.current = null;
      }
    };
  }, [viewMode]);

  const activeRoute = routes[selectedRouteIndex];
  
  // Calculate relative carbon savings comparison
  const fastestRoute = routes.find(r => r.type === 'fastest');
  const ecoRoute = routes.find(r => r.type === 'eco');
  let carbonSavingsPct = 0;
  if (fastestRoute && ecoRoute) {
    carbonSavingsPct = Math.round(((fastestRoute.co2 - ecoRoute.co2) / fastestRoute.co2) * 100);
  }

  // Google Maps Center Coordinate
  let mapCenter = { lat: 13.0827, lng: 80.2707 };
  if (activeRoute && activeRoute.path.length > 0) {
    const midIdx = Math.floor(activeRoute.path.length / 2);
    mapCenter = { lat: activeRoute.path[midIdx].lat, lng: activeRoute.path[midIdx].lng };
  }

  return (
    <div className="w-full h-full bg-[#050508] flex flex-col relative overflow-hidden animate-in fade-in duration-300">
      {/* Header */}
      <div className="p-10 border-b border-[#1f2937] relative bg-[#0a0a0f] shrink-0">
        <div className="absolute top-7 right-8">
          <AnimatedButton label="Back to Twin" onClick={onClose} color="#00f3ff" />
        </div>
        <div className="flex items-center gap-4 mb-4">
          <Navigation className="text-cyan-400 w-8 h-8 rotate-[45deg]"/>
          <h2 className="text-4xl font-black text-white uppercase tracking-tight">
            Eco-Friendly <ShinyText text="Route Planner" speed={4} />
          </h2>
        </div>
        <p className="text-[#b9cacb] text-sm max-w-2xl">
          Simulate travel pathways across Chennai's node grids. Select locations to evaluate how urban tree canopies and traffic multipliers affect real-time transport carbon footprints.
        </p>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 w-full flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side: Route Controls */}
        <div className="w-full lg:w-[480px] bg-[#111216] border-r border-[#1f2937] flex flex-col h-full shrink-0 overflow-y-auto custom-scrollbar p-6 space-y-6">
          
          {/* Dropdown Selectors */}
          <div className="space-y-4 bg-[#0a0a0f] p-5 rounded-2xl border border-[#2d3342] shadow-md">
            <h3 className="text-cyan-400 text-xs uppercase tracking-widest font-bold flex items-center gap-2">
              <Compass className="w-4 h-4 animate-spin-slow" /> ROUTING CONFIGURATION
            </h3>
            
            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Departure Point</label>
              <select 
                value={startPlace}
                onChange={(e) => setStartPlace(e.target.value)}
                className="w-full bg-[#181a20] border border-[#2d3342] hover:border-cyan-500/50 text-white rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none transition-all cursor-pointer"
              >
                {ROUTE_LOCATIONS.map((loc, i) => (
                  <option key={i} value={loc.name} disabled={loc.name === endPlace}>{loc.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">Arrival Destination</label>
              <select 
                value={endPlace}
                onChange={(e) => setEndPlace(e.target.value)}
                className="w-full bg-[#181a20] border border-[#2d3342] hover:border-cyan-500/50 text-white rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none transition-all cursor-pointer"
              >
                {ROUTE_LOCATIONS.map((loc, i) => (
                  <option key={i} value={loc.name} disabled={loc.name === startPlace}>{loc.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Savings Metric Panel */}
          {carbonSavingsPct > 0 && (
            <div className="bg-[#112a1f] border border-emerald-500/30 p-5 rounded-2xl flex items-center gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                <Trees className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">ECO SAVINGS MULTIPLIER</div>
                <div className="text-2xl font-black text-white">{carbonSavingsPct}% Less CO₂</div>
                <div className="text-gray-400 text-[10px] mt-0.5">By avoiding gridlocked expressways and routing via tree-lined avenues.</div>
              </div>
            </div>
          )}

          {/* Route Options List */}
          <div className="space-y-4">
            <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest pl-1">ALTERNATIVE ROUTE OPTIONS</h3>
            
            {routes.map((rt, idx) => {
              const isSelected = idx === selectedRouteIndex;
              const borderTheme = rt.type === 'eco' 
                ? 'hover:border-[#39ff14]/50 border-emerald-920' 
                : rt.type === 'fastest' 
                  ? 'hover:border-[#ff3b30]/50 border-red-920' 
                  : 'hover:border-[#f59e0b]/50 border-amber-920';

              const activeBorder = isSelected
                ? rt.type === 'eco'
                  ? 'border-[#39ff14] bg-[#39ff14]/5 shadow-[0_0_15px_rgba(57,255,20,0.15)]'
                  : rt.type === 'fastest'
                    ? 'border-[#ff3b30] bg-[#ff3b30]/5 shadow-[0_0_15px_rgba(255,59,48,0.15)]'
                    : 'border-[#f59e0b] bg-[#f59e0b]/5 shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                : 'border-[#2d3342]';

              return (
                <SpotlightCard
                  key={idx}
                  onClick={() => setSelectedRouteIndex(idx)}
                  className={`bg-[#181a20] border p-5 rounded-2xl transition-all cursor-pointer ${activeBorder} ${borderTheme}`}
                  spotlightColor={rt.type === 'eco' ? 'rgba(57,255,20,0.1)' : rt.type === 'fastest' ? 'rgba(255,59,48,0.1)' : 'rgba(245,158,11,0.1)'}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-2.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider
                      ${rt.type === 'eco' ? 'bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/25' : 
                        rt.type === 'fastest' ? 'bg-[#ff3b30]/10 text-[#ff3b30] border border-[#ff3b30]/25' : 
                        'bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/25'}`}
                    >
                      {rt.type === 'eco' ? 'GREENEST' : rt.type === 'fastest' ? 'FASTEST' : 'BALANCED'}
                    </span>
                    <span className="text-white text-xs font-mono font-bold">{rt.distance} km</span>
                  </div>

                  <h4 className="text-white text-sm font-bold uppercase tracking-wide mb-1">{rt.name}</h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed mb-4">{rt.description}</p>

                  <div className="grid grid-cols-3 gap-2 border-t border-[#1f2937] pt-4 mt-2 text-center">
                    <div>
                      <div className="text-[8px] text-gray-500 uppercase font-bold tracking-wider">CO₂ Emission</div>
                      <div className={`text-xs font-bold font-mono mt-0.5 ${rt.type === 'eco' ? 'text-[#39ff14]' : 'text-white'}`}>{rt.co2} kg</div>
                    </div>
                    <div>
                      <div className="text-[8px] text-gray-500 uppercase font-bold tracking-wider">Travel Time</div>
                      <div className="text-xs font-bold font-mono text-white mt-0.5 flex items-center justify-center gap-1">
                        <Clock className="w-3 h-3 opacity-60" /> {rt.duration}m
                      </div>
                    </div>
                    <div>
                      <div className="text-[8px] text-gray-500 uppercase font-bold tracking-wider">Canopy Cover</div>
                      <div className="text-xs font-bold font-mono text-cyan-400 mt-0.5">{rt.greeneryScore}%</div>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

        </div>

        {/* Right Side: Map Display */}
        <div className="flex-1 h-full relative bg-[#0a0a0f]">
          
          {/* Map Container */}
          <div className="w-full h-full relative" style={{ minHeight: '100%' }}>
            {viewMode === '2D' ? (
              googleApiKey ? (
                <APIProvider apiKey={googleApiKey}>
                  <Map
                    style={{ width: '100%', height: '100%' }}
                    defaultCenter={mapCenter}
                    center={mapCenter}
                    defaultZoom={12}
                    colorScheme="DARK"
                    disableDefaultUI={true}
                  >
                    {/* Render Markers */}
                    {routes[selectedRouteIndex]?.path.length > 0 && (
                      <>
                        <Marker 
                          position={routes[selectedRouteIndex].path[0]} 
                          label={{ text: 'A', color: '#002008', fontWeight: 'bold' }}
                          title="Start Point"
                        />
                        <Marker 
                          position={routes[selectedRouteIndex].path[routes[selectedRouteIndex].path.length - 1]} 
                          label={{ text: 'B', color: '#002022', fontWeight: 'bold' }}
                          title="Arrival Destination"
                        />
                      </>
                    )}

                    {/* Draw Polylines */}
                    {routes.map((rt, idx) => {
                      const isSelected = idx === selectedRouteIndex;
                      const color = rt.type === 'eco' 
                        ? '#39ff14' 
                        : rt.type === 'fastest' 
                          ? '#ff3b30' 
                          : '#f59e0b';
                      
                      return (
                        <PolylineHelper 
                          key={idx}
                          path={rt.path}
                          strokeColor={color}
                          strokeOpacity={isSelected ? 0.9 : 0.2}
                          strokeWeight={isSelected ? 6 : 3}
                        />
                      );
                    })}
                  </Map>
                </APIProvider>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500 font-mono">Google Maps Key missing</div>
              )
            ) : (
              <div ref={cesiumContainerRef} className="absolute inset-0 w-full h-full" style={{ background: '#000' }} />
            )}
          </div>

          {/* 2D/3D Toggles overlay */}
          <div className="absolute top-4 left-4 flex gap-2 z-20">
            <button 
              onClick={() => setViewMode('2D')}
              className={`px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 transition-colors cursor-pointer ${viewMode === '2D' ? 'bg-blue-600 text-white border border-blue-500' : 'bg-[#181a20]/90 text-gray-400 border border-[#2d3342] hover:text-white backdrop-blur'}`}
            >
              2D Pathway
            </button>
            <button 
              onClick={() => setViewMode('3D')}
              className={`px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 transition-colors cursor-pointer ${viewMode === '3D' ? 'bg-emerald-600 text-white border border-emerald-500' : 'bg-[#181a20]/90 text-gray-400 border border-[#2d3342] hover:text-white backdrop-blur'}`}
            >
              3D Pathway
            </button>
          </div>

          {/* Bottom Route Legend Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#111216]/95 border border-[#1f2937] backdrop-blur rounded-xl p-4 shadow-2xl pointer-events-none w-[360px] z-20">
             <div className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-wider text-center">EMISSION COLOR CODE</div>
             <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-[#39ff14] flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_8px_#39ff14]"></span> Eco Route</span>
                <span className="text-[#f59e0b] flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] shadow-[0_0_8px_#f59e0b]"></span> Balanced</span>
                <span className="text-[#ff3b30] flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ff3b30] shadow-[0_0_8px_#ff3b30]"></span> Fastest</span>
             </div>
          </div>

        </div>

      </div>
    </div>
  );
};
