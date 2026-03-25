import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import type { MapMouseEvent } from '@vis.gl/react-google-maps';
import type { Hotspot, Intervention } from '../engines/co2Calculator';
import { INTERVENTION_SPECS } from '../engines/co2Calculator';
import { HotspotPopup } from './HotspotPopup';
import { Droplet, Leaf, Wind } from 'lucide-react';

interface MapAreaProps {
  hotspots: Hotspot[];
  interventions: Intervention[];
  onMapClick: (lat: number, lng: number) => void;
  isPlacing: boolean;
}

export const MapArea = ({ hotspots, interventions, onMapClick, isPlacing }: MapAreaProps) => {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_KEY || "";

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
      {apiKey ? (
        <APIProvider apiKey={apiKey}>
          <Map
            defaultCenter={{ lat: 13.0827, lng: 80.2707 }} // Chennai Focus
            defaultZoom={12}
            mapId="e7c8441f7147db84"
            disableDefaultUI={true}
            onClick={handleMapClick}
          >
            {/* Render Chennai Hotspots */}
            {hotspots.map((hs) => (
              <AdvancedMarker 
                key={hs.id} 
                position={{ lat: hs.lat, lng: hs.lng }} 
                onClick={() => setSelectedHotspot(hs)}
              >
                <div className="relative flex items-center justify-center cursor-pointer transition-transform hover:scale-125">
                  <div 
                    className="absolute rounded-full opacity-40 blur-sm pointer-events-none transition-all duration-1000 animate-pulse"
                    style={{ width: '45px', height: '45px', backgroundColor: hs.color }}
                  ></div>
                  <div 
                    className="relative rounded-full shadow-[0_0_10px_currentColor] border-2 border-[#13141c] z-10 transition-all duration-1000 animate-pulse"
                    style={{ width: '15px', height: '15px', backgroundColor: hs.color, color: hs.color }}
                  ></div>
                </div>
              </AdvancedMarker>
            ))}

            {/* Render Interventions (Local Block Deployments) */}
            {interventions.map((inv) => {
              const spec = INTERVENTION_SPECS[inv.type];
              return (
                <AdvancedMarker key={inv.id} position={{ lat: inv.lat, lng: inv.lng }} zIndex={50}>
                  <div className="relative flex items-center justify-center transform scale-110">
                     <div 
                      className="absolute rounded-full animate-ping opacity-60"
                      style={{ width: '50px', height: '50px', backgroundColor: spec.color }}
                     ></div>
                     <div className="w-8 h-8 rounded-full border-2 border-[#1f2937] flex items-center justify-center shadow-[0_0_15px_currentColor] z-20"
                          style={{ backgroundColor: spec.color, color: spec.color }}>
                       {getInterventionIcon(inv.type)}
                     </div>
                  </div>
                </AdvancedMarker>
              )
            })}

            {selectedHotspot && (
              <HotspotPopup 
                hotspot={selectedHotspot} 
                onClose={() => setSelectedHotspot(null)} 
              />
            )}
          </Map>
        </APIProvider>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
          <p>Google Maps API Key missing in .env</p>
        </div>
      )}
      
      {/* Legend */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-[#13141c]/90 backdrop-blur-lg px-8 py-3 rounded-full border border-[#1f2937] flex gap-8 text-sm font-semibold pointer-events-none shadow-2xl">
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#39ff14] shadow-[0_0_10px_#39ff14]"></div> Low CO₂</span>
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#ffaa00] shadow-[0_0_10px_#ffaa00]"></div> Medium CO₂</span>
        <span className="flex items-center gap-3 text-gray-300"><div className="w-3 h-3 rounded-full bg-[#ff073a] shadow-[0_0_10px_#ff073a]"></div> High CO₂</span>
      </div>
    </div>
  );
};
