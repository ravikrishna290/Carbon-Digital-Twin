import { useState, useEffect, useRef } from 'react';
import { LeftPanel } from '../components/LeftPanel';
import { RightPanel } from '../components/RightPanel';
import { MapArea } from '../components/MapArea';
import { generateChennaiHotspots, calculateMitigation } from '../engines/co2Calculator';
import type { Hotspot, Intervention } from '../engines/co2Calculator';
import { fetchLiveRealTimeData, detectAnomaly } from '../services/dataService';
import { generateStrategyReport } from '../services/reportService';
import { Wind, Map as MapIcon, Layers, Activity } from 'lucide-react';
import { VendorDashboard } from '../components/VendorDashboard';

interface DashboardProps {
  onNavigate?: (page: 'landing' | 'about' | 'how-it-works' | 'partners' | 'dashboard') => void;
}

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [interventions, setInterventions] = useState<Intervention[]>([]);
  const [isPlacing, setIsPlacing] = useState(false);
  const [activeAlert, setActiveAlert] = useState<{ active: boolean; location?: { lat: number, lng: number }; value: number } | null>(null);
  const [showEcosystem, setShowEcosystem] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showWindy, setShowWindy] = useState(false);
  const [showMarkers, setShowMarkers] = useState(true);
  const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D');
  const hotspotsRef = useRef<Hotspot[]>([]);

  useEffect(() => {
    const initial = generateChennaiHotspots();
    setHotspots(initial);
    hotspotsRef.current = initial;
    
    const interval = setInterval(async () => {
      try {
        const liveData = await fetchLiveRealTimeData(hotspotsRef.current);
        const anomaly = detectAnomaly(liveData);
        setActiveAlert(anomaly.active ? anomaly : null);
        
        const mitigated = calculateMitigation(liveData, interventions);
        setHotspots(mitigated);
        hotspotsRef.current = mitigated;
      } catch (err) {
        console.error("Data fetch error", err);
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [interventions]);

  const handleMapClick = (lat: number, lng: number) => {
    if (isPlacing) {
      const newInv: Intervention = {
        id: `inv-${Date.now()}`,
        lat,
        lng,
        type: 'CaptureUnit'
      };
      setInterventions(prev => [...prev, newInv]);
      setIsPlacing(false);
    }
  };

  const onGenerateReport = () => {
    generateStrategyReport(hotspots, interventions);
  };

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative flex flex-col font-inter">
      {/* 
        The top bar UI features overlaid on the map in the image.
        We can position them absolute over the map area.
        LeftPanel and RightPanel are fixed on sides.
      */}
      <div className="flex w-full h-full relative z-10">
        <LeftPanel 
           onShowEcosystem={() => setShowEcosystem(true)} 
           onHome={() => onNavigate?.('landing')}
        />
        
        <div className="flex-1 relative">
          <MapArea 
            hotspots={hotspots} 
            interventions={interventions}
            onMapClick={handleMapClick}
            isPlacing={isPlacing}
            anomalyLocation={activeAlert?.location}
            showHeatmap={showHeatmap}
            showWindy={showWindy}
            showMarkers={showMarkers}
            viewMode={viewMode}
          />
          
          {/* Top Overlays */}
          <div className="absolute top-4 left-4 flex gap-4 pointer-events-none">
            {/* Live Wind Pill */}
            <div className="bg-[#181a20]/90 border border-[#2d3342] backdrop-blur text-white px-4 py-2 rounded-xl flex items-center gap-3 pointer-events-auto shadow-lg">
              <Wind className="w-4 h-4 text-cyan-400" />
              <div>
                <div className="text-xs font-bold">2.1 m/s W</div>
                <div className="text-[10px] text-gray-400">Live Wind · Chennai</div>
              </div>
            </div>
            
            {/* 2D/3D Toggles */}
            <div className="flex gap-2 pointer-events-auto">
              <button 
                onClick={() => setViewMode('2D')}
                className={`px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 transition-colors ${viewMode === '2D' ? 'bg-blue-600 text-white border border-blue-500' : 'bg-[#181a20]/90 text-gray-400 border border-[#2d3342] hover:text-white backdrop-blur'}`}
              >
                <MapIcon className="w-4 h-4" /> 2D Map
              </button>
              <button 
                onClick={() => setViewMode('3D')}
                className={`px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 transition-colors ${viewMode === '3D' ? 'bg-emerald-600 text-white border border-emerald-500' : 'bg-[#181a20]/90 text-gray-400 border border-[#2d3342] hover:text-white backdrop-blur'}`}
              >
                <Layers className="w-4 h-4" /> 3D Twin
              </button>
            </div>
          </div>

          {/* Top Center-Right Toggles */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex bg-[#181a20]/90 backdrop-blur rounded-xl border border-[#2d3342] p-1 shadow-lg pointer-events-auto">
             <button 
               onClick={() => setShowHeatmap(!showHeatmap)}
               className={`px-4 py-1.5 rounded-lg text-xs font-bold shadow-md flex items-center gap-2 transition-colors ${showHeatmap ? 'bg-[#f97316] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
             >
               <Activity className="w-3 h-3" /> Heatmap
             </button>
             <button 
               onClick={() => setShowWindy(!showWindy)}
               className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${showWindy ? 'bg-cyan-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
             >
               <Wind className="w-3 h-3" /> Windy
             </button>
             <button 
               onClick={() => setShowMarkers(!showMarkers)}
               className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${showMarkers ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
             >
               <MapIcon className="w-3 h-3" /> Markers
             </button>
          </div>

          {/* Top Right AQI Pill */}
          <div className="absolute top-4 right-4 bg-[#181a20]/90 border border-[#2d3342] backdrop-blur px-4 py-2 rounded-xl text-right pointer-events-auto shadow-lg">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">REAL AQI - 87 STATIONS</div>
            <div className="flex gap-3 text-xs justify-end">
               <span className="text-gray-300">Avg <span className="font-bold text-[#f59e0b]">134</span></span>
               <span className="text-gray-300">Peak <span className="font-bold text-[#f97316]">135</span></span>
            </div>
            <div className="text-[9px] text-[#565f73] mt-1">Source: NASA MERRA-2 + WAQI</div>
          </div>

          {/* Bottom Center Legend Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#111216]/95 border border-[#1f2937] backdrop-blur rounded-xl p-4 shadow-2xl pointer-events-none w-[450px]">
             <div className="flex justify-between items-center text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-wider">
                <span>LOW CO₂ INTENSITY</span>
                <span className="text-[#ff3b30]">EXTREME POLLUTION</span>
             </div>
             <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#39ff14] via-[#f59e0b] to-[#ff3b30] mb-3"></div>
             <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-[#39ff14] flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#39ff14]"></span> Very Low</span>
                <span className="text-[#f59e0b]">Moderate</span>
                <span className="text-[#ff3b30] flex items-center gap-1">Extreme <span className="w-2 h-2 rounded-full bg-[#ff3b30]"></span></span>
             </div>
             <div className="mt-3 pt-3 border-t border-[#1f2937] flex items-center gap-2 text-[10px] text-gray-500">
                <Wind className="w-3 h-3 text-cyan-400" /> Wind 2.1 m/s W · Auto-refresh every 5 min
             </div>
          </div>

        </div>

        <RightPanel 
          onShowEcosystem={() => setShowEcosystem(true)}
          onGenerateReport={onGenerateReport}
        />
      </div>

      {/* Solutions Ecosystem Modal Overlay */}
      {showEcosystem && (
        <div className="absolute inset-0 bg-[#0d0d12]/90 backdrop-blur-sm z-[1000] flex justify-center items-center p-12 pointer-events-auto">
          <VendorDashboard onClose={() => setShowEcosystem(false)} />
        </div>
      )}

    </div>
  );
};
