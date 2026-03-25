import React from 'react';
import { InfoWindow } from '@vis.gl/react-google-maps';
import type { Hotspot } from '../engines/co2Calculator';
import { AlertTriangle, Info } from 'lucide-react';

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

  let suggestedAction = "Monitor levels";
  if (hotspot.cluster === 'High') {
    if (cause.includes("Traffic")) suggestedAction = "Redirect traffic from this zone.";
    else suggestedAction = "Issue industrial emission warnings.";
  } else if (hotspot.cluster === 'Medium') {
    suggestedAction = "Prepare to limit heavy vehicle entry.";
  }

  return (
    <InfoWindow 
      position={{ lat: hotspot.lat, lng: hotspot.lng }} 
      onCloseClick={onClose}
    >
      <div className="p-2 w-64 bg-transparent text-[#0a0a0f] font-sans">
        <div className="flex items-center gap-2 mb-3 border-b border-gray-200 pb-2">
          {hotspot.cluster === 'High' ? <AlertTriangle className="text-[#ff073a] w-5 h-5"/> : <Info className="text-[#00f3ff] w-5 h-5"/>}
          <h3 className="font-bold text-sm tracking-wide">Zone Tracker {hotspot.id}</h3>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600 text-xs font-semibold">Local AQI Score</span>
          <span className="font-bold text-xl px-2 py-1 rounded-md text-white" style={{ backgroundColor: hotspot.color }}>
            {hotspot.co2Score}
          </span>
        </div>

        <div className="mb-4">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Primary Factor</p>
          <p className="text-sm font-semibold">{cause} ({contribution}%)</p>
        </div>

        <div className="bg-gray-100 rounded-lg p-3 border border-gray-200">
          <p className="text-[10px] text-blue-600 mb-1 font-bold uppercase tracking-widest">Suggested Action</p>
          <p className="text-xs text-gray-700 font-medium">{suggestedAction}</p>
        </div>
      </div>
    </InfoWindow>
  );
};
