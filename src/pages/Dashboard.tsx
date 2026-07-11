import { useState, useEffect, useRef } from 'react';
import { LeftPanel } from '../components/LeftPanel';
import { RightPanel } from '../components/RightPanel';
import { MapArea } from '../components/MapArea';
import { generateChennaiHotspots, calculateMitigation } from '../engines/co2Calculator';
import type { Hotspot, Intervention, InterventionType } from '../engines/co2Calculator';
import { fetchLiveRealTimeData, detectAnomaly } from '../services/dataService';
import type { LiveStats } from '../services/dataService';
import { generateStrategyReport } from '../services/reportService';
import { Wind, Map as MapIcon, Layers, Activity, Menu, Sliders, X } from 'lucide-react';
import { VendorDashboard } from '../components/VendorDashboard';

import type { PageRoute } from '../App';

interface DashboardProps {
  onNavigate?: (page: PageRoute) => void;
}

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [interventions, setInterventions] = useState<Intervention[]>([]);
  
  // Placement State
  const [activeIntervention, setActiveIntervention] = useState<InterventionType | null>(null);
  
  // Mobile drawer navigation state
  const [isLeftOpen, setIsLeftOpen] = useState(false);
  const [isRightOpen, setIsRightOpen] = useState(false);
  
  const [activeAlert, setActiveAlert] = useState<{ active: boolean; location?: { lat: number, lng: number }; value: number } | null>(null);
  const [showEcosystem, setShowEcosystem] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showWindy, setShowWindy] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D');
  
  const [historyData, setHistoryData] = useState<{ time: string; avgCo2: number }[]>([]);
  const [currentAvgScore, setCurrentAvgScore] = useState<number>(0);

  // Live weather & traffic state
  const [liveStats, setLiveStats] = useState<LiveStats>({
    windSpeed: 2.1,
    windDirection: 270,
    temperature: 30,
    trafficCongestion: 45,
    apiStatus: { openWeather: 'ERROR', openAq: 'ERROR', tomTom: 'ERROR' }
  });

  // Manual simulation state
  const [isManualSimulation, setIsManualSimulation] = useState<boolean>(false);
  const [manualTrafficMultiplier, setManualTrafficMultiplier] = useState<number>(1.0);
  const [manualWindSpeed, setManualWindSpeed] = useState<number>(4.0);

  // Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const hotspotsRef = useRef<Hotspot[]>([]);
  const interventionsRef = useRef<Intervention[]>(interventions);
  const isManualRef = useRef<boolean>(isManualSimulation);
  const manualTrafficRef = useRef<number>(manualTrafficMultiplier);
  const manualWindRef = useRef<number>(manualWindSpeed);

  useEffect(() => {
    interventionsRef.current = interventions;
  }, [interventions]);

  useEffect(() => {
    isManualRef.current = isManualSimulation;
  }, [isManualSimulation]);

  useEffect(() => {
    manualTrafficRef.current = manualTrafficMultiplier;
  }, [manualTrafficMultiplier]);

  useEffect(() => {
    manualWindRef.current = manualWindSpeed;
  }, [manualWindSpeed]);

  const updateAggregates = (data: Hotspot[]) => {
    if (data.length === 0) return;
    const avg = data.reduce((acc, h) => acc + h.basePollution, 0) / data.length;
    setCurrentAvgScore(avg);
    
    setHistoryData(prev => {
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const newHistory = [...prev, { time: timeStr, avgCo2: Math.round(avg) }];
      if (newHistory.length > 30) newHistory.shift();
      return newHistory;
    });
  };

  useEffect(() => {
    const initial = generateChennaiHotspots();
    setHotspots(initial);
    hotspotsRef.current = initial;
    updateAggregates(initial);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { hotspots: liveData, stats } = await fetchLiveRealTimeData(
          hotspotsRef.current,
          isManualRef.current,
          manualTrafficRef.current,
          manualWindRef.current
        );
        const anomaly = detectAnomaly(liveData);
        setActiveAlert(anomaly.active ? anomaly : null);
        
        const mitigated = calculateMitigation(liveData, interventionsRef.current);
        setHotspots(mitigated);
        hotspotsRef.current = mitigated;
        setLiveStats(stats);
        updateAggregates(mitigated);
      } catch (err) {
        console.error("Data fetch error", err);
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Toast Timer
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToastMessage = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
  };

  const handleMapClick = (lat: number, lng: number) => {
    if (activeIntervention) {
      const newInv: Intervention = {
        id: `inv-${Date.now()}`,
        lat,
        lng,
        type: activeIntervention
      };
      setInterventions(prev => [...prev, newInv]);
      setActiveIntervention(null);
      
      const label = activeIntervention === 'CaptureUnit' ? 'Roadside Filter' : activeIntervention === 'VerticalGarden' ? 'Green Wall' : 'Biofilter';
      showToastMessage(`Successfully placed ${label} on map!`, 'success');
    }
  };

  const deployIntegration = (type: InterventionType, partnerName: string) => {
    if (hotspots.length === 0) return;

    // Find the highest pollution hotspot
    let highestHotspot = hotspots[0];
    for (let i = 1; i < hotspots.length; i++) {
      if (hotspots[i].basePollution > highestHotspot.basePollution) {
        highestHotspot = hotspots[i];
      }
    }

    const newInv: Intervention = {
      id: `inv-${Date.now()}`,
      type,
      lat: highestHotspot.lat,
      lng: highestHotspot.lng
    };

    setInterventions(prev => [...prev, newInv]);
    setShowEcosystem(false); // Close modal
    
    const label = type === 'CaptureUnit' ? 'Roadside Filter' : type === 'VerticalGarden' ? 'Green Wall' : 'Biofilter';
    showToastMessage(`Successfully deployed ${partnerName}'s ${label} at Zone ${highestHotspot.id} (AQI: ${Math.round(highestHotspot.basePollution)})!`, 'success');
  };

  const onGenerateReport = () => {
    generateStrategyReport(hotspots, interventions);
    showToastMessage("Strategy report exported to system files!", "info");
  };

  const activeWindSpeed = isManualSimulation ? manualWindSpeed : liveStats.windSpeed;

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative flex flex-col font-inter">
      
      {/* Drawer Backdrops */}
      {isLeftOpen && (
        <div 
          onClick={() => setIsLeftOpen(false)}
          className="fixed inset-0 bg-black/60 z-[1400] lg:hidden"
        />
      )}
      {isRightOpen && (
        <div 
          onClick={() => setIsRightOpen(false)}
          className="fixed inset-0 bg-black/60 z-[1400] lg:hidden"
        />
      )}

      {/* Slide-out Drawers for Mobile */}
      <div className={`fixed inset-y-0 left-0 w-64 h-full bg-[#111216] border-r border-ecotech-darkborder z-[1500] transform transition-transform duration-300 ${isLeftOpen ? 'translate-x-0' : '-translate-x-full'} lg:hidden`}>
        <div className="absolute top-4 right-4 z-[1600]">
          <button onClick={() => setIsLeftOpen(false)} className="text-gray-400 hover:text-white p-2">
            <X className="w-5 h-5" />
          </button>
        </div>
        <LeftPanel 
           onShowEcosystem={() => { setShowEcosystem(true); setIsLeftOpen(false); }} 
           onHome={() => onNavigate?.('landing')}
           onShowRouting={() => onNavigate?.('routing')}
           apiStatus={liveStats.apiStatus}
        />
      </div>

      <div className={`fixed inset-y-0 right-0 w-96 max-w-[90vw] h-full bg-[#111216] border-l border-ecotech-darkborder z-[1500] transform transition-transform duration-300 ${isRightOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
        <div className="absolute top-4 left-4 z-[1600]">
          <button onClick={() => setIsRightOpen(false)} className="text-gray-400 hover:text-white p-2">
            <X className="w-5 h-5" />
          </button>
        </div>
        <RightPanel 
          onShowEcosystem={() => { setShowEcosystem(true); setIsRightOpen(false); }}
          onGenerateReport={onGenerateReport}
          historyData={historyData}
          currentAvgScore={currentAvgScore}
          activeIntervention={activeIntervention}
          setActiveIntervention={setActiveIntervention}
          interventionsCount={interventions.length}
          liveStats={liveStats}
          isManualSimulation={isManualSimulation}
          setIsManualSimulation={setIsManualSimulation}
          manualTrafficMultiplier={manualTrafficMultiplier}
          setManualTrafficMultiplier={setManualTrafficMultiplier}
          manualWindSpeed={manualWindSpeed}
          setManualWindSpeed={setManualWindSpeed}
        />
      </div>

      <div className="flex w-full h-full relative z-10">
        {/* Desktop LeftPanel */}
        <div className="hidden lg:block lg:relative h-full z-20">
          <LeftPanel 
             onShowEcosystem={() => setShowEcosystem(true)} 
             onHome={() => onNavigate?.('landing')}
             onShowRouting={() => onNavigate?.('routing')}
             apiStatus={liveStats.apiStatus}
          />
        </div>
        
        <div className="flex-1 relative">
          <MapArea 
            hotspots={hotspots} 
            interventions={interventions}
            onMapClick={handleMapClick}
            isPlacing={activeIntervention !== null}
            anomalyLocation={activeAlert?.location}
            showHeatmap={showHeatmap}
            showWindy={showWindy}
            showMarkers={showMarkers}
            viewMode={viewMode}
            windSpeed={activeWindSpeed}
            windDirection={liveStats.windDirection}
          />
          
          {/* Top Overlays */}
          <div className="absolute top-4 left-4 flex items-center gap-3 pointer-events-none z-20">
            {/* Hamburger button for mobile */}
            <button 
              onClick={() => setIsLeftOpen(true)}
              className="lg:hidden p-2.5 rounded-xl bg-ecotech-forestgray/95 border border-ecotech-darkborder text-ecotech-cream pointer-events-auto shadow-lg active:scale-95 transition-transform"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Live Wind Pill */}
            <div className="bg-ecotech-forestgray/90 border border-ecotech-darkborder backdrop-blur text-ecotech-cream px-3 py-1.5 rounded-xl flex items-center gap-2 pointer-events-auto shadow-lg">
              <Wind className="w-3.5 h-3.5 text-ecotech-green animate-pulse" />
              <div>
                <div className="text-[10px] font-bold">{activeWindSpeed.toFixed(1)} m/s</div>
                <div className="text-[8px] text-ecotech-beige/60">Wind</div>
              </div>
            </div>
            
            {/* 2D/3D Toggles */}
            <div className="flex gap-1.5 pointer-events-auto">
              <button 
                onClick={() => setViewMode('2D')}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold shadow-lg flex items-center gap-1.5 transition-colors cursor-pointer ${viewMode === '2D' ? 'bg-ecotech-green text-ecotech-cream border border-ecotech-green' : 'bg-ecotech-forestgray/90 text-ecotech-beige/60 border border-ecotech-darkborder hover:text-ecotech-cream backdrop-blur'}`}
              >
                <MapIcon className="w-3.5 h-3.5" /> 2D
              </button>
              <button 
                onClick={() => setViewMode('3D')}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold shadow-lg flex items-center gap-1.5 transition-colors cursor-pointer ${viewMode === '3D' ? 'bg-ecotech-green text-ecotech-cream border border-ecotech-green' : 'bg-ecotech-forestgray/90 text-ecotech-beige/60 border border-ecotech-darkborder hover:text-ecotech-cream backdrop-blur'}`}
              >
                <Layers className="w-3.5 h-3.5" /> 3D
              </button>
            </div>
          </div>

          {/* Top Center-Right Toggles */}
          <div className="absolute top-16 md:top-4 left-1/2 -translate-x-1/2 flex bg-ecotech-forestgray/90 backdrop-blur rounded-xl border border-ecotech-darkborder p-1 shadow-lg pointer-events-auto z-20 max-w-[95vw] overflow-x-auto">
             <button 
               onClick={() => setShowHeatmap(!showHeatmap)}
               className={`px-3 py-1 rounded-lg text-[10px] font-bold shadow-md flex items-center gap-1.5 transition-colors cursor-pointer ${showHeatmap ? 'bg-ecotech-green text-ecotech-cream' : 'text-ecotech-beige/40 hover:text-ecotech-cream hover:bg-white/5'}`}
             >
               <Activity className="w-3 h-3" /> Heatmap
             </button>
             <button 
               onClick={() => setShowWindy(!showWindy)}
               className={`px-3 py-1 rounded-lg text-[10px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${showWindy ? 'bg-ecotech-green text-ecotech-cream' : 'text-ecotech-beige/40 hover:text-ecotech-cream hover:bg-white/5'}`}
             >
               <Wind className="w-3 h-3" /> Windy
             </button>
             <button 
               onClick={() => setShowMarkers(!showMarkers)}
               className={`px-3 py-1 rounded-lg text-[10px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${showMarkers ? 'bg-ecotech-green text-ecotech-cream' : 'text-ecotech-beige/40 hover:text-ecotech-cream hover:bg-white/5'}`}
             >
               <MapIcon className="w-3 h-3" /> Markers
             </button>
          </div>

          {/* Top Right AQI Pill */}
          <div className="absolute top-4 right-4 flex items-center gap-2 pointer-events-none z-20">
            <div className="hidden sm:block bg-ecotech-forestgray/90 border border-ecotech-darkborder backdrop-blur px-3 py-1.5 rounded-xl text-right shadow-lg">
              <div className="text-[8px] font-bold text-ecotech-beige/40 uppercase tracking-widest mb-0.5">REAL AQI</div>
              <div className="text-[10px] font-bold text-ecotech-cream">Avg: <span className="text-[#f59e0b]">{Math.round(currentAvgScore)}</span></div>
            </div>

            {/* Slider/Control toggle for mobile */}
            <button 
              onClick={() => setIsRightOpen(true)}
              className="lg:hidden p-2.5 rounded-xl bg-ecotech-forestgray/95 border border-ecotech-darkborder text-ecotech-cream pointer-events-auto shadow-lg active:scale-95 transition-transform"
            >
              <Sliders className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Center Legend Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-ecotech-forestgray/95 border border-ecotech-darkborder backdrop-blur rounded-xl p-4 shadow-2xl pointer-events-none w-[90vw] md:w-[450px] z-20">
             <div className="flex justify-between items-center text-[10px] font-bold text-ecotech-beige/45 mb-2 uppercase tracking-wider">
                <span>LOW CO₂ INTENSITY</span>
                <span className="text-[#ff3b30]">EXTREME POLLUTION</span>
             </div>
             <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#39ff14] via-[#f59e0b] to-[#ff3b30] mb-3"></div>
             <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-[#39ff14] flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#39ff14]"></span> Very Low</span>
                <span className="text-[#f59e0b]">Moderate</span>
                <span className="text-[#ff3b30] flex items-center gap-1">Extreme <span className="w-2.5 h-2.5 rounded-full bg-[#ff3b30]"></span></span>
             </div>
             <div className="mt-3 pt-3 border-t border-ecotech-darkborder flex items-center gap-2 text-[10px] text-ecotech-beige/40">
                <Wind className="w-3 h-3 text-ecotech-green" /> Wind {activeWindSpeed.toFixed(1)} m/s · Auto-refreshing (5s interval)
              </div>
          </div>

        </div>

        {/* Desktop RightPanel */}
        <div className="hidden lg:block lg:relative h-full z-20">
          <RightPanel 
            onShowEcosystem={() => setShowEcosystem(true)}
            onGenerateReport={onGenerateReport}
            historyData={historyData}
            currentAvgScore={currentAvgScore}
            activeIntervention={activeIntervention}
            setActiveIntervention={setActiveIntervention}
            interventionsCount={interventions.length}
            liveStats={liveStats}
            isManualSimulation={isManualSimulation}
            setIsManualSimulation={setIsManualSimulation}
            manualTrafficMultiplier={manualTrafficMultiplier}
            setManualTrafficMultiplier={setManualTrafficMultiplier}
            manualWindSpeed={manualWindSpeed}
            setManualWindSpeed={setManualWindSpeed}
          />
        </div>
      </div>

      {/* Solutions Ecosystem Modal Overlay */}
      {showEcosystem && (
        <div className="absolute inset-0 bg-[#050508] z-[1000] flex flex-col pointer-events-auto">
          <VendorDashboard onClose={() => setShowEcosystem(false)} onDeploy={deployIntegration} />
        </div>
      )}

      {/* Sleek Custom CSS/React Toast Banner */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none transition-all duration-300">
          <div className={`bg-[#111216]/95 border-2 backdrop-blur-md text-white px-6 py-3.5 rounded-full flex items-center gap-3 font-semibold text-xs uppercase tracking-wider shadow-[0_10px_35px_rgba(0,0,0,0.8)]
            ${toast.type === 'success' ? 'border-[#39ff14]/70 shadow-[0_0_20px_rgba(57,255,20,0.25)]' : 
              toast.type === 'error' ? 'border-[#ff3b30]/70 shadow-[0_0_20px_rgba(255,59,48,0.25)]' : 
              'border-cyan-400/70 shadow-[0_0_20px_rgba(0,242,255,0.25)]'}`}
          >
            <div className={`w-2.5 h-2.5 rounded-full animate-pulse
              ${toast.type === 'success' ? 'bg-[#39ff14]' : 
                toast.type === 'error' ? 'bg-[#ff3b30]' : 
                'bg-cyan-400'}`}
            ></div>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

    </div>
  );
};
