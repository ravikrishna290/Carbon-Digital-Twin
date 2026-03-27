import { useState, useEffect, useRef } from 'react';
import { LeftPanel } from '../components/LeftPanel';
import { RightPanel } from '../components/RightPanel';
import { MapArea } from '../components/MapArea';
import { generateChennaiHotspots, calculateMitigation } from '../engines/co2Calculator';
import type { Hotspot, Intervention } from '../engines/co2Calculator';
import { fetchLiveRealTimeData, detectAnomaly } from '../services/dataService';
import { generateStrategyReport } from '../services/reportService';
import { Wind, Map as MapIcon, Layers, Activity } from 'lucide-react';

export const Dashboard = () => {
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [interventions, setInterventions] = useState<Intervention[]>([]);
  const [isPlacing, setIsPlacing] = useState(false);
  const [activeAlert, setActiveAlert] = useState<{ active: boolean; location?: { lat: number, lng: number }; value: number } | null>(null);
  const [showEcosystem, setShowEcosystem] = useState(false);
  const hotspotsRef = useRef<Hotspot[]>([]);

  useEffect(() => {
    const initial = generateChennaiHotspots();
    setHotspots(initial);
    hotspotsRef.current = initial;
    
    const interval = setInterval(async () => {
      try {
        const liveData = await fetchLiveRealTimeData(hotspotsRef.current, interventions);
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
        <LeftPanel onShowEcosystem={() => setShowEcosystem(true)} />
        
        <div className="flex-1 relative">
          <MapArea 
            hotspots={hotspots} 
            interventions={interventions}
            onMapClick={handleMapClick}
            isPlacing={isPlacing}
            anomalyLocation={activeAlert?.location}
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
              <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold border border-blue-500 shadow-lg flex items-center gap-2">
                <MapIcon className="w-4 h-4" /> 2D Map
              </button>
              <button className="bg-[#181a20]/90 text-gray-400 hover:text-white px-4 py-2 rounded-xl text-xs font-bold border border-[#2d3342] shadow-lg flex items-center gap-2 backdrop-blur transition-colors">
                <Layers className="w-4 h-4" /> 3D Twin
              </button>
            </div>
          </div>

          {/* Top Center-Right Toggles */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex bg-[#181a20]/90 backdrop-blur rounded-xl border border-[#2d3342] p-1 shadow-lg pointer-events-auto">
             <button className="px-4 py-1.5 bg-[#f97316] text-white rounded-lg text-xs font-bold shadow-md flex items-center gap-2">
               <Activity className="w-3 h-3" /> Heatmap
             </button>
             <button className="px-4 py-1.5 text-gray-400 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors">
               <Wind className="w-3 h-3" /> Windy
             </button>
             <button className="px-4 py-1.5 text-gray-400 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors">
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
          <div className="w-full max-w-5xl bg-[#111216] border border-[#1f2937] rounded-2xl flex flex-col h-full shadow-2xl relative overflow-hidden">
             
             {/* Header */}
             <div className="p-10 border-b border-[#1f2937] relative">
                <button 
                  onClick={() => setShowEcosystem(false)}
                  className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
                <h2 className="text-4xl font-black text-white uppercase tracking-tight mb-4">The Network That Neutralizes Carbon</h2>
                
                <div className="grid grid-cols-4 gap-4 mt-8">
                  <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342]">
                    <div className="text-3xl font-black text-cyan-400">12+</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Partners</div>
                  </div>
                  <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342]">
                    <div className="text-3xl font-black text-[#f59e0b]">3</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Cities</div>
                  </div>
                  <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342]">
                    <div className="text-3xl font-black text-[#39ff14]">34%</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Reduction Potential</div>
                  </div>
                  <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342]">
                    <div className="text-3xl font-black text-[#8b5cf6]">200K+</div>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Nodes</div>
                  </div>
                </div>
             </div>

             {/* Filter Tabs */}
             <div className="px-10 py-4 border-b border-[#1f2937] flex gap-6 bg-[#0a0b0d]">
                <button className="text-cyan-400 text-xs font-bold uppercase tracking-wider border-b-2 border-cyan-400 pb-4 -mb-4">All Partners (12)</button>
                <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors">Clean Energy (4)</button>
                <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors">NGOs (3)</button>
                <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors">Conservation (3)</button>
                <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors">Circular Economy (2)</button>
             </div>

             {/* Grid */}
             <div className="flex-1 overflow-y-auto p-10 grid grid-cols-2 gap-6 custom-scrollbar">
                {[
                  { name: "GreenPeace Chennai", cat: "NGO", val: "-15 AQI Integration", link: "greenpeace.org", phone: "+91 44 2432 0211" },
                  { name: "EcoEngine Chennai", cat: "Clean Tech", val: "-25 AQI Integration", link: "ecoengine.in", phone: "+91 99887 76655" },
                  { name: "SustainLink NGO", cat: "Conservation", val: "Ecology Data Sync", link: "sustainlink.org", phone: "+91 88776 65544" },
                  { name: "Madras Waste Mgmt", cat: "Circular Economy", val: "Methane Tracker", link: "mwm.in", phone: "+91 44 2233 4455" }
                ].map((p, i) => (
                  <div key={i} className="bg-[#181a20] border border-[#2d3342] hover:border-cyan-500/50 p-6 rounded-2xl transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-3 py-1 bg-[#111216] border border-[#1f2937] text-white text-[10px] font-bold tracking-widest uppercase rounded-full">{p.cat}</span>
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 uppercase">{p.name}</h3>
                    <div className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase rounded-lg mb-6">
                      CarbonTwin Value: {p.val}
                    </div>
                    
                    <div className="flex items-center gap-4 border-t border-[#2d3342] pt-4 mt-auto">
                      <button className="flex-1 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-gray-200 transition-colors text-center">
                         Connect Partner →
                      </button>
                    </div>
                  </div>
                ))}
             </div>

             {/* Footer CTA Banner */}
             <div className="p-8 bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border-t border-blue-500/30 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-black text-xl uppercase tracking-wider">Deploy Your Solutions on the CarbonTwin Grid</h4>
                  <div className="text-gray-400 text-xs mt-1">Connect your API, visualize your impact, and join the network.</div>
                </div>
                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-transparent border border-gray-500 hover:border-white text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors">
                    Learn Architecture
                  </button>
                  <button onClick={() => setShowEcosystem(false)} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-black uppercase tracking-widest rounded-lg transition-colors shadow-[0_0_15px_rgba(0,243,255,0.4)]">
                    Launch Twin
                  </button>
                </div>
             </div>
          </div>
        </div>
      )}

    </div>
  );
};
