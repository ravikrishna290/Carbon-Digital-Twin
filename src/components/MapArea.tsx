import { useState, useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import type { MapMouseEvent } from '@vis.gl/react-google-maps';
import type { Hotspot, Intervention } from '../engines/co2Calculator';
import { INTERVENTION_SPECS } from '../engines/co2Calculator';
import { HotspotPopup } from './HotspotPopup';
import { Droplet, Leaf, Wind, Maximize2, Layers } from 'lucide-react';
import * as Cesium from 'cesium';
import "cesium/Build/Cesium/Widgets/widgets.css";

// Configure Cesium Ion Token
(Cesium as any).Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;

interface MapAreaProps {
  hotspots: Hotspot[];
  interventions: Intervention[];
  onMapClick: (lat: number, lng: number) => void;
  isPlacing: boolean;
  anomalyLocation?: { lat: number, lng: number };
}

export const MapArea = ({ hotspots, interventions, onMapClick, isPlacing, anomalyLocation }: MapAreaProps) => {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D');
  const cesiumContainerRef = useRef<HTMLDivElement>(null);
  const cesiumViewerRef = useRef<Cesium.Viewer | null>(null);
  const hotspotsEntityRef = useRef<Cesium.Entity[]>([]);
  const anomalyRingRef = useRef<Cesium.Entity | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY || "";

  // 1. Wind Particle Animation Logic (2D Overlay)
  useEffect(() => {
    if (viewMode === '2D') {
      const canvas = document.getElementById('wind-canvas') as HTMLCanvasElement;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animationFrameId: number;
      const particles: { x: number, y: number, v: number, l: number }[] = [];
      const numParticles = 120;

      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          v: 0.5 + Math.random() * 1.5,
          l: 20 + Math.random() * 40
        });
      }

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.4)';
        ctx.lineWidth = 1;

        particles.forEach(p => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.l, p.y - p.l * 0.2); // Directional drift
          ctx.stroke();

          p.x += p.v;
          p.y -= p.v * 0.2;

          if (p.x > canvas.width) p.x = -p.l;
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
    }
  }, [viewMode]);

  // 2. Heatmap & Anomaly Synchronization for 3D View
  useEffect(() => {
    if (viewMode === '3D' && cesiumViewerRef.current) {
        const viewer = cesiumViewerRef.current;
        viewer.entities.suspendEvents();
        
        hotspotsEntityRef.current.forEach(e => viewer.entities.remove(e));
        hotspotsEntityRef.current = [];

        if (anomalyLocation && !anomalyRingRef.current) {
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
        } else if (!anomalyLocation && anomalyRingRef.current) {
            viewer.entities.remove(anomalyRingRef.current);
            anomalyRingRef.current = null;
        }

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
      viewer.entities.resumeEvents();
    }
  }, [hotspots, viewMode, anomalyLocation]);

  // 3. Initialize Cesium 3D Viewer
  useEffect(() => {
    if (viewMode === '3D' && cesiumContainerRef.current && !cesiumViewerRef.current) {
        const initCesium = async () => {
            if (!cesiumContainerRef.current) return;
            const viewer = new Cesium.Viewer(cesiumContainerRef.current, {
                terrainProvider: await Cesium.createWorldTerrainAsync(),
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

            Cesium.createGooglePhotorealistic3DTileset().then((tileset: Cesium.Cesium3DTileset) => {
                viewer.scene.primitives.add(tileset);
            });

            viewer.camera.flyTo({
                destination: Cesium.Cartesian3.fromDegrees(80.2707, 13.0427, 4500),
                orientation: { heading: 0, pitch: Cesium.Math.toRadians(-45) }
            });

            if (viewer.scene.skyAtmosphere) viewer.scene.skyAtmosphere.show = true;
            viewer.scene.fog.enabled = true;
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

  const handleMapClick = (e: MapMouseEvent) => {
    if (isPlacing && e.detail.latLng) {
      onMapClick(e.detail.latLng.lat, e.detail.latLng.lng);
    }
  };

  const getInterventionIcon = (type: string) => {
    if (type === 'CaptureUnit') return <Wind className="w-4 h-4 text-black" />;
    if (type === 'VerticalGarden') return <Leaf className="w-4 h-4 text-black" />;
    return <Droplet className="w-4 h-4 text-black" />;
  };

  return (
    <div className={`flex-1 relative bg-[#0a0a0f] ${isPlacing ? 'cursor-crosshair' : ''}`}>
      <div className="absolute top-6 left-6 z-[1000] flex gap-2">
        <button onClick={() => setViewMode('2D')} className={`px-4 py-2 rounded-lg border backdrop-blur-md flex items-center gap-2 ${viewMode === '2D' ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'bg-white/5 border-white/10 text-gray-400'}`}><Layers className="w-4 h-4" /> 2D View</button>
        <button onClick={() => setViewMode('3D')} className={`px-4 py-2 rounded-lg border backdrop-blur-md flex items-center gap-2 ${viewMode === '3D' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-white/5 border-white/10 text-gray-400'}`}><Maximize2 className="w-4 h-4" /> 3D Twin</button>
      </div>

      {viewMode === '2D' ? (
        apiKey ? (
          <div className="w-full h-full relative">
            <APIProvider apiKey={apiKey}>
              <Map defaultCenter={{ lat: 13.0827, lng: 80.2707 }} defaultZoom={12} mapId="e7c8441f7147db84" disableDefaultUI={true} onClick={handleMapClick}>
                <div className="absolute inset-0 pointer-events-none z-[500] opacity-30"><canvas id="wind-canvas" className="w-full h-full"></canvas></div>
                {anomalyLocation && (
                  <AdvancedMarker position={{ lat: anomalyLocation.lat, lng: anomalyLocation.lng }} zIndex={999}>
                    <div className="relative flex items-center justify-center">
                        <div className="absolute w-[120px] h-[120px] bg-red-600/20 rounded-full animate-ping border-2 border-red-500/50"></div>
                        <div className="w-4 h-4 bg-red-600 rounded-full shadow-[0_0_20px_#ef4444] animate-pulse"></div>
                    </div>
                  </AdvancedMarker>
                )}
                {hotspots.map((hs) => (
                  <AdvancedMarker key={hs.id} position={{ lat: hs.lat, lng: hs.lng }} onClick={() => setSelectedHotspot(hs)}>
                    <div className="relative flex items-center justify-center cursor-pointer transition-all hover:scale-150 group">
                      <div className="absolute rounded-full opacity-60 blur-lg pointer-events-none transition-all duration-1000 group-hover:opacity-100" style={{ width: '42px', height: '42px', backgroundColor: hs.color }}></div>
                      <div className="relative rounded-full shadow-[0_0_12px_currentColor] border border-white/40 z-10" style={{ width: '6px', height: '6px', backgroundColor: hs.color, color: hs.color }}></div>
                    </div>
                  </AdvancedMarker>
                ))}
                {interventions.map((inv) => (
                  <AdvancedMarker key={inv.id} position={{ lat: inv.lat, lng: inv.lng }} zIndex={50}>
                    <div className="relative flex items-center justify-center transform scale-110">
                       <div className="absolute rounded-full animate-ping opacity-60" style={{ width: '50px', height: '50px', backgroundColor: INTERVENTION_SPECS[inv.type].color }}></div>
                       <div className="w-8 h-8 rounded-full border-2 border-[#1f2937] flex items-center justify-center shadow-[0_0_15px_currentColor] z-20" style={{ backgroundColor: INTERVENTION_SPECS[inv.type].color, color: INTERVENTION_SPECS[inv.type].color }}>{getInterventionIcon(inv.type)}</div>
                    </div>
                  </AdvancedMarker>
                ))}
                {selectedHotspot && <HotspotPopup hotspot={selectedHotspot} onClose={() => setSelectedHotspot(null)} />}
              </Map>
            </APIProvider>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">API Key missing</div>
        )
      ) : (
        <div ref={cesiumContainerRef} className="w-full h-full" style={{ background: '#000' }} />
      )}
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-[#13141c]/90 backdrop-blur-lg px-8 py-3 rounded-full border border-[#1f2937] flex gap-8 text-sm font-semibold pointer-events-none shadow-2xl z-[1000]">
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#39ff14] shadow-[0_0_10px_#39ff14]"></div> Low CO₂</span>
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#ffaa00] shadow-[0_0_10px_#ffaa00]"></div> Medium CO₂</span>
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#ff073a] shadow-[0_0_10px_#ff073a]"></div> High CO₂</span>
      </div>
    </div>
  );
};
