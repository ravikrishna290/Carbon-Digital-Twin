import { useState, useEffect, useRef } from 'react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import type { Hotspot, Intervention } from '../engines/co2Calculator';
import { INTERVENTION_SPECS } from '../engines/co2Calculator';
import { HotspotPopup } from './HotspotPopup';
import * as Cesium from 'cesium';
import "cesium/Build/Cesium/Widgets/widgets.css";
import { Jelly } from 'ldrs/react';
import 'ldrs/react/Jelly.css';

// Configure Cesium Ion Token
(Cesium as any).Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;

interface MapAreaProps {
  hotspots: Hotspot[];
  interventions: Intervention[];
  onMapClick: (lat: number, lng: number) => void;
  isPlacing: boolean;
  anomalyLocation?: { lat: number, lng: number };
  showHeatmap: boolean;
  showWindy: boolean;
  showMarkers: boolean;
  viewMode: '2D' | '3D';
  windSpeed: number;
  windDirection: number;
}

export const MapArea = ({ hotspots, interventions, onMapClick, isPlacing, anomalyLocation, showHeatmap, showWindy, showMarkers, viewMode, windSpeed, windDirection }: MapAreaProps) => {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [cesiumReady, setCesiumReady] = useState(false);

  // Reset loader state whenever viewMode switches
  useEffect(() => {
    setMapLoaded(false);
    setCesiumReady(false);
  }, [viewMode]);
  const cesiumContainerRef = useRef<HTMLDivElement>(null);
  const cesiumViewerRef = useRef<Cesium.Viewer | null>(null);
  const hotspotsEntityRef = useRef<Cesium.Entity[]>([]);
  const anomalyRingRef = useRef<Cesium.Entity | null>(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY || "";

  // 1. Wind Particle Animation Logic (2D Overlay)
  useEffect(() => {
    const canvas = document.getElementById('wind-canvas') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (viewMode === '2D' && showWindy) {

      let animationFrameId: number;
      const particles: { x: number, y: number, v: number, l: number }[] = [];
      const numParticles = 120;

      // Meteorological wind direction to Cartesian vector
      const rad = (windDirection * Math.PI) / 180;
      const dx = -Math.sin(rad);
      const dy = Math.cos(rad);

      // Base speed scaled by windSpeed (minimum speed 0.2 to keep particles active)
      const baseSpeed = Math.max(0.2, windSpeed * 0.4);

      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          v: baseSpeed * (0.8 + Math.random() * 0.4),
          l: 15 + Math.random() * 30
        });
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.45)';
        ctx.lineWidth = 1;

        particles.forEach(p => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + dx * p.l, p.y + dy * p.l);
          ctx.stroke();

          p.x += dx * p.v;
          p.y += dy * p.v;

          // Wrap boundaries
          if (p.x > canvas.width + p.l) p.x = -p.l;
          if (p.x < -p.l) p.x = canvas.width + p.l;
          if (p.y > canvas.height + p.l) p.y = -p.l;
          if (p.y < -p.l) p.y = canvas.height + p.l;
        });
        animationFrameId = requestAnimationFrame(animate);
      };

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };

      window.addEventListener('resize', resize);
      resize();
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', resize);
      };
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }, [viewMode, showWindy, windSpeed, windDirection]);

  // 2. Heatmap & Anomaly Synchronization for 3D View
  useEffect(() => {
    if (viewMode === '3D' && cesiumViewerRef.current) {
        const viewer = cesiumViewerRef.current;
        viewer.entities.suspendEvents();
        
        hotspotsEntityRef.current.forEach(e => viewer.entities.remove(e));
        hotspotsEntityRef.current = [];

        if (anomalyLocation && !anomalyRingRef.current && showMarkers) {
             anomalyRingRef.current = viewer.entities.add({
                position: Cesium.Cartesian3.fromDegrees(anomalyLocation.lng, anomalyLocation.lat),
                ellipse: {
                    semiMinorAxis: 1500,
                    semiMajorAxis: 1500,
                    material: new Cesium.ColorMaterialProperty(Cesium.Color.RED.withAlpha(0.2)),
                    outline: true,
                    outlineColor: Cesium.Color.RED,
                    height: 50,
                    heightReference: Cesium.HeightReference.RELATIVE_TO_GROUND
                }
             });
        } else if ((!anomalyLocation || !showMarkers) && anomalyRingRef.current) {
            viewer.entities.remove(anomalyRingRef.current);
            anomalyRingRef.current = null;
        }

      if (showHeatmap) {
        hotspots.forEach((hs, index) => {
          const position = Cesium.Cartesian3.fromDegrees(hs.lng, hs.lat);
          
          // 1. High-fidelity Glowing Circles
          const radius = hs.cluster === 'High' ? 1200.0 : hs.cluster === 'Medium' ? 800.0 : 400.0;
          const ellipse = viewer.entities.add({
              position: position,
              ellipse: {
                  semiMinorAxis: radius,
                  semiMajorAxis: radius,
                  material: Cesium.Color.fromCssColorString(hs.color).withAlpha(0.25),
                  outline: true,
                  outlineColor: Cesium.Color.fromCssColorString(hs.color).withAlpha(0.5),
                  height: 20,
                  heightReference: Cesium.HeightReference.RELATIVE_TO_GROUND
              }
          });

          // 2. Translucent Core Glow
          viewer.entities.add({
              position: position,
              ellipse: {
                  semiMinorAxis: radius * 0.4,
                  semiMajorAxis: radius * 0.4,
                  material: Cesium.Color.fromCssColorString(hs.color).withAlpha(0.5),
                  height: 30,
                  heightReference: Cesium.HeightReference.RELATIVE_TO_GROUND
              }
          });

          // 3. Persistent AQI Labels (as seen in screenshot)
          viewer.entities.add({
              position: position,
              label: {
                  text: `AQI ${index + 1}`,
                  font: 'bold 9px Orbitron, sans-serif',
                  style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                  fillColor: Cesium.Color.WHITE,
                  outlineColor: Cesium.Color.BLACK,
                  outlineWidth: 2,
                  showBackground: true,
                  backgroundColor: Cesium.Color.fromCssColorString('#0a0a0f').withAlpha(0.5),
                  pixelOffset: new Cesium.Cartesian2(0, -15),
                  heightReference: Cesium.HeightReference.RELATIVE_TO_GROUND,
                  disableDepthTestDistance: Number.POSITIVE_INFINITY // Keep labels visible through buildings
              }
          });

          if (hs.cluster === 'High') {
                const plumeHeight = 2000;
                viewer.entities.add({
                    position: Cesium.Cartesian3.fromDegrees(hs.lng, hs.lat, plumeHeight / 2),
                    cylinder: {
                        length: plumeHeight,
                        topRadius: 1000.0,
                        bottomRadius: radius,
                        material: new Cesium.ColorMaterialProperty(Cesium.Color.fromCssColorString('#ff073a').withAlpha(0.12)),
                        outline: true,
                        outlineColor: Cesium.Color.fromCssColorString('#ff073a').withAlpha(0.35),
                    }
                });
                
                viewer.entities.add({
                    position: Cesium.Cartesian3.fromDegrees(hs.lng, hs.lat, plumeHeight + 200),
                    label: {
                        text: '⚠️ CRITICAL POLLUTION ZONE',
                        font: 'bold 12px Inter, sans-serif',
                        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                        fillColor: Cesium.Color.WHITE,
                        outlineColor: Cesium.Color.RED,
                        outlineWidth: 3,
                        pixelOffset: new Cesium.Cartesian2(0, -20),
                        heightReference: Cesium.HeightReference.RELATIVE_TO_GROUND
                    }
                });
          }
          hotspotsEntityRef.current.push(ellipse);
        });
      }
      viewer.entities.resumeEvents();
    }
  }, [hotspots, viewMode, anomalyLocation, showHeatmap, showMarkers]);

  // 3. Initialize Cesium 3D Viewer
  useEffect(() => {
    if (viewMode === '3D' && cesiumContainerRef.current && !cesiumViewerRef.current) {
        const initCesium = async () => {
          setCesiumReady(false);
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
                    baseLayer: baseLayer,
                    animation: false,
                    timeline: false,
                    baseLayerPicker: false,
                    geocoder: false,
                    homeButton: false,
                    infoBox: false,
                    sceneModePicker: false,
                    selectionIndicator: false,
                    navigationHelpButton: false,
                    scene3DOnly: true,
                });
            } catch (err) {
                console.error("Cesium initialization failed:", err);
                return;
            }

            try {
                const terrainProvider = await Cesium.createWorldTerrainAsync();
                viewer.scene.terrainProvider = terrainProvider;
            } catch (err) {
                console.warn("Cesium World Terrain failed to load, using default ellipsoid:", err);
            }

            Cesium.createGooglePhotorealistic3DTileset({
                key: import.meta.env.VITE_GOOGLE_MAPS_KEY
            }).then((tileset: Cesium.Cesium3DTileset) => {
                viewer.scene.primitives.add(tileset);
            }).catch((err) => {
                console.error("Error loading Google 3D Tileset:", err);
            });

            viewer.camera.flyTo({
                destination: Cesium.Cartesian3.fromDegrees(80.2707, 13.0427, 4500),
                orientation: { heading: 0, pitch: Cesium.Math.toRadians(-45) }
            });

            if (viewer.scene.skyAtmosphere) viewer.scene.skyAtmosphere.show = true;
            viewer.scene.fog.enabled = true;
            cesiumViewerRef.current = viewer;
            setCesiumReady(true);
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

  const handleMapClick = (e: any) => {
    if (isPlacing && e.detail.latLng) {
      onMapClick(e.detail.latLng.lat, e.detail.latLng.lng);
    }
  };

  const getMarkerSvg = (color: string, size: number, glow: boolean) => {
    const c = color.replace('#', '%23');
    if (glow) {
      return `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"%3E%3Cdefs%3E%3Cfilter id="glow" x="-50%25" y="-50%25" width="200%25" height="200%25"%3E%3CfeGaussianBlur stdDeviation="6" result="coloredBlur"/%3E%3CfeMerge%3E%3CfeMergeNode in="coloredBlur"/%3E%3CfeMergeNode in="SourceGraphic"/%3E%3C/feMerge%3E%3C/filter%3E%3C/defs%3E%3Ccircle cx="30" cy="30" r="${size}" fill="${c}" filter="url(%23glow)" stroke="white" stroke-width="1.5"/%3E%3C/svg%3E`;
    }
    return `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30"%3E%3Ccircle cx="15" cy="15" r="${size}" fill="${c}" stroke="%231f2937" stroke-width="2"/%3E%3C/svg%3E`;
  };

  // Whether to show the jelly loader
  const showLoader = viewMode === '2D' ? !mapLoaded : !cesiumReady;

  return (
    <div className={`flex-1 w-full h-full relative bg-[#0a0a0f] ${isPlacing ? 'cursor-crosshair' : ''}`} style={{ minHeight: '100vh', minWidth: '100%' }}>

      {/* ── Jelly Loader Overlay ── */}
      {showLoader && (
        <div
          className="absolute inset-0 z-[9000] flex flex-col items-center justify-center gap-5"
          style={{ background: 'rgba(5,5,10,0.92)', backdropFilter: 'blur(6px)' }}
        >
          <Jelly size="52" speed="0.9" color="#00f3ff" />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#00f3ff99' }}>
              {viewMode === '2D' ? 'Loading 2D Map' : 'Initializing 3D Twin'}
            </span>
            <span style={{ fontSize: '9px', color: '#ffffff22', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Chennai · CarbonTwin AI
            </span>
          </div>
        </div>
      )}

      {viewMode === '2D' ? (
        apiKey ? (
          <div className="w-full h-full relative" style={{ minHeight: '100vh' }}>
            <APIProvider apiKey={apiKey}>
              <Map
                style={{ width: '100%', height: '100vh' }}
                defaultCenter={{ lat: 13.0827, lng: 80.2707 }}
                defaultZoom={12}
                colorScheme="DARK"
                disableDefaultUI={true}
                onClick={handleMapClick}
                onTilesLoaded={() => setMapLoaded(true)}
              >
                <div className="absolute inset-0 pointer-events-none z-[500]"><canvas id="wind-canvas" className="w-full h-full"></canvas></div>
                {anomalyLocation && showMarkers && (
                  <Marker 
                    position={{ lat: anomalyLocation.lat, lng: anomalyLocation.lng }} 
                    zIndex={999}
                    icon={{
                      url: getMarkerSvg('#ff0000', 8, true),
                      anchor: { x: 30, y: 30 } as any
                    }}
                  />
                )}
                {showHeatmap && hotspots.map((hs) => (
                  <Marker 
                    key={hs.id} 
                    position={{ lat: hs.lat, lng: hs.lng }} 
                    onClick={() => setSelectedHotspot(hs)}
                    icon={{
                      url: getMarkerSvg(hs.color, hs.cluster === 'High' ? 10 : hs.cluster === 'Medium' ? 7 : 4, true),
                      anchor: { x: 30, y: 30 } as any
                    }}
                  />
                ))}
                {showMarkers && interventions.map((inv) => (
                  <Marker 
                    key={inv.id} 
                    position={{ lat: inv.lat, lng: inv.lng }} 
                    zIndex={50}
                    icon={{
                      url: getMarkerSvg(INTERVENTION_SPECS[inv.type].color, 12, false),
                      anchor: { x: 15, y: 15 } as any
                    }}
                  />
                ))}
                {selectedHotspot && showHeatmap && <HotspotPopup hotspot={selectedHotspot} onClose={() => setSelectedHotspot(null)} />}
              </Map>
            </APIProvider>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">API Key missing</div>
        )
      ) : (
        <div ref={cesiumContainerRef} className="absolute inset-0 w-full h-full" style={{ background: '#000', minHeight: '100vh', minWidth: '100%' }} />
      )}
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-[#13141c]/90 backdrop-blur-lg px-8 py-3 rounded-full border border-[#1f2937] flex gap-8 text-sm font-semibold pointer-events-none shadow-2xl z-[1000]">
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#39ff14] shadow-[0_0_10px_#39ff14]"></div> Low CO₂</span>
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#ffaa00] shadow-[0_0_10px_#ffaa00]"></div> Medium CO₂</span>
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#ff073a] shadow-[0_0_10px_#ff073a]"></div> High CO₂</span>
      </div>
    </div>
  );
};
