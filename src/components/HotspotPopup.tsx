import React from 'react';
import { InfoWindow } from '@vis.gl/react-google-maps';
import type { Hotspot } from '../engines/co2Calculator';
import { AlertTriangle, Info, X } from 'lucide-react';

interface Props {
  hotspot: Hotspot;
  onClose: () => void;
}

export const HotspotPopup: React.FC<Props> = ({ hotspot, onClose }) => {
  const maxFactor = Math.max(hotspot.basePollution, hotspot.traffic, hotspot.weatherImpact);
  let cause = "Unknown";
  if(maxFactor === hotspot.traffic) cause = "Traffic Congestion";
  else if (maxFactor === hotspot.basePollution) cause = "Industrial Pollution";
  else cause = "Weather Trapping";

  const total = hotspot.basePollution + hotspot.traffic + hotspot.weatherImpact;
  const contribution = Math.round((maxFactor / total) * 100) || 0;

  // Real-Time Derived Statistics
  const aqiScore = Math.min(500, Math.round((hotspot.basePollution * 1.5) + (hotspot.traffic * 0.4)));
  const pm25 = Math.round(hotspot.basePollution * 0.85);
  const nox = Math.round(hotspot.traffic * 1.2);

  let suggestedAction = "Monitor local particle levels.";
  if (hotspot.cluster === 'High') {
    if (cause.includes("Traffic")) suggestedAction = "Reroute commercial transit immediately.";
    else suggestedAction = "Dispatch emergency inspection team.";
  } else if (hotspot.cluster === 'Medium') {
    suggestedAction = "Prepare to throttle nearby industrial output.";
  }

  return (
    <InfoWindow 
      position={{ lat: hotspot.lat, lng: hotspot.lng }} 
      onCloseClick={onClose}
      headerDisabled={true}
    >
      <div className="w-[300px] bg-[#050508]/95 backdrop-blur-xl text-white font-sans rounded-xl border border-white/10 shadow-2xl relative overflow-hidden mt-2 p-1">
        
        {/* Glowing Gradient Background Layer */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r" style={{ backgroundImage: `linear-gradient(to right, transparent, ${hotspot.color}, transparent)` }}></div>
        
        <div className="p-4">
          <div className="flex items-center gap-2 mb-4">
            {hotspot.cluster === 'High' ? <AlertTriangle className="text-[#ff073a] w-5 h-5 animate-pulse"/> : <Info className="text-[#00f3ff] w-5 h-5"/>}
            <h3 className="font-bold text-sm tracking-widest uppercase text-white/90">Sector {hotspot.id}</h3>
          </div>

          <button onClick={onClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors cursor-pointer z-50">
             <X className="w-5 h-5" />
          </button>
          
          <div className="flex justify-between items-center mb-5 bg-white/5 rounded-lg p-3 border border-white/5">
            <span className="text-white/60 text-xs font-semibold tracking-wide">REAL-TIME AQI</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-3xl px-3 py-1 rounded-md text-white shadow-[0_0_15px_currentColor]" style={{ backgroundColor: hotspot.color, color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                {aqiScore}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-5">
             <div className="bg-black/40 p-2 rounded border border-white/5">
                <p className="text-[10px] text-emerald-400 font-bold tracking-widest mb-1">PM2.5 DENSITY</p>
                <p className="text-sm text-white font-mono">{pm25} <span className="text-white/40 text-[10px]">µg/m³</span></p>
             </div>
             <div className="bg-black/40 p-2 rounded border border-white/5">
                <p className="text-[10px] text-cyan-400 font-bold tracking-widest mb-1">NO₂ LEVELS</p>
                <p className="text-sm text-white font-mono">{nox} <span className="text-white/40 text-[10px]">ppb</span></p>
             </div>
          </div>

          <div className="mb-4">
            <p className="text-[10px] text-white/50 uppercase tracking-widest mb-1 border-b border-white/10 pb-1">DOMINANT FACTOR</p>
            <div className="flex items-center justify-between mt-2">
               <p className="text-xs font-semibold text-white/90">{cause}</p>
               <span className="text-xs font-bold text-white/70 bg-white/10 px-2 py-0.5 rounded">{contribution}%</span>
            </div>
          </div>

          <div className="bg-red-500/10 rounded-lg p-3 border border-red-500/20">
            <p className="text-[10px] text-red-400 mb-1 font-bold uppercase tracking-widest">AI MITIGATION THREAD</p>
            <p className="text-xs text-white/80 font-medium leading-relaxed">{suggestedAction}</p>
          </div>
        </div>
      </div>
    </InfoWindow>
  );
};
