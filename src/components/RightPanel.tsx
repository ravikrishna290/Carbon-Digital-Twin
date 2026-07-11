import React from 'react';
import { 
  Zap, 
  Wind,
  AlertTriangle,
  MapPin,
  Activity,
  FileText,
  Gauge
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { getCarbonScoreGrade } from '../engines/co2Calculator';
import type { InterventionType } from '../engines/co2Calculator';
import type { LiveStats } from '../services/dataService';

interface RightPanelProps {
  onShowEcosystem: () => void;
  onGenerateReport: () => void;
  historyData: { time: string; avgCo2: number }[];
  currentAvgScore: number;
  activeIntervention: InterventionType | null;
  setActiveIntervention: (t: InterventionType | null) => void;
  interventionsCount: number;
  liveStats: LiveStats;
  isManualSimulation: boolean;
  setIsManualSimulation: (b: boolean) => void;
  manualTrafficMultiplier: number;
  setManualTrafficMultiplier: (n: number) => void;
  manualWindSpeed: number;
  setManualWindSpeed: (n: number) => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({ 
  onShowEcosystem, 
  onGenerateReport,
  historyData,
  currentAvgScore,
  activeIntervention,
  setActiveIntervention,
  interventionsCount,
  liveStats,
  isManualSimulation,
  setIsManualSimulation,
  manualTrafficMultiplier,
  setManualTrafficMultiplier,
  manualWindSpeed,
  setManualWindSpeed
}) => {
  const grade = getCarbonScoreGrade(currentAvgScore);

  const handleSelect = (t: InterventionType) => {
    if (activeIntervention === t) setActiveIntervention(null);
    else setActiveIntervention(t);
  };

  // Dynamically calculate attribution percentages based on traffic multiplier
  const trafficPct = Math.min(90, Math.max(10, Math.round(65 * (isManualSimulation ? manualTrafficMultiplier : 1.0))));
  const remaining = 100 - trafficPct;
  const industryPct = Math.round(remaining * (22 / 35));
  const residentialPct = 100 - trafficPct - industryPct;

  return (
    <div className="w-[360px] bg-[#111216] border-l border-[#1f2937] flex flex-col h-full shadow-[-5px_0_30px_rgba(0,0,0,0.5)] z-20 font-inter overflow-y-auto custom-scrollbar">
      
      {/* 1. Header */}
      <div className="p-5 pt-8 border-b border-[#1f2937] text-center flex flex-col items-center justify-center bg-[#0a0a0f] relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400 opacity-5 rounded-full blur-2xl pointer-events-none"></div>
        <h3 className="text-[#565f73] text-[10px] font-bold uppercase tracking-[0.2em] mb-2">CITY CARBON GRADE</h3>
        <div className={`text-6xl font-black mb-1 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] ${grade === 'A' || grade === 'B' ? 'text-[#39ff14]' : grade === 'C' ? 'text-[#f59e0b]' : 'text-[#ff3b30]'}`}>
          {grade}
        </div>
        <div className="text-xl font-bold text-white mb-3">
          {Math.round(currentAvgScore)} <span className="text-xs text-gray-500 font-normal">AQI avg</span>
        </div>

        {/* Dynamic Stats Grid */}
        <div className="grid grid-cols-3 gap-2 w-full border-t border-[#1f2937]/60 pt-3 mt-1 text-center">
          <div>
            <div className="text-[9px] text-[#565f73] uppercase tracking-wider font-bold">Traffic</div>
            <div className="text-xs font-bold text-[#f59e0b] mt-0.5">
              {isManualSimulation 
                ? `${Math.min(100, Math.round(liveStats.trafficCongestion * manualTrafficMultiplier))}%` 
                : `${liveStats.trafficCongestion}%`}
            </div>
          </div>
          <div>
            <div className="text-[9px] text-[#565f73] uppercase tracking-wider font-bold">Wind</div>
            <div className="text-xs font-bold text-[#00f3ff] mt-0.5">
              {(isManualSimulation ? manualWindSpeed : liveStats.windSpeed).toFixed(1)} m/s
            </div>
          </div>
          <div>
            <div className="text-[9px] text-[#565f73] uppercase tracking-wider font-bold">Temp</div>
            <div className="text-xs font-bold text-white mt-0.5">{liveStats.temperature}°C</div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-5">
        
        {/* Simulation Controls Panel */}
        <div className="bg-[#0a0a0f] border border-[#1f2937] rounded-xl p-4">
          <h3 className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5 text-[#f59e0b]" /> Simulation Controls</span>
            <span className={`text-[8px] px-1.5 py-0.5 rounded font-mono border ${isManualSimulation ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/30 animate-pulse' : 'bg-[#39ff14]/10 text-[#39ff14] border-[#39ff14]/30'}`}>
              {isManualSimulation ? 'MANUAL OVERRIDE' : 'LIVE API SYNC'}
            </span>
          </h3>

          {/* Toggle Mode */}
          <div className="flex items-center justify-between mb-4 bg-[#111216] p-1 rounded-lg border border-[#1f2937]">
            <button
              onClick={() => setIsManualSimulation(false)}
              className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${notIsManual()}`}
            >
              Live API
            </button>
            <button
              onClick={() => setIsManualSimulation(true)}
              className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${isManual()}`}
            >
              Manual Sim
            </button>
          </div>

          {/* Sliders */}
          <div className={`space-y-4 transition-opacity duration-300 ${isManualSimulation ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
            {/* Traffic Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-400">Traffic Density</span>
                <span className="text-[#f59e0b] font-mono font-bold">{manualTrafficMultiplier.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={manualTrafficMultiplier}
                onChange={(e) => setManualTrafficMultiplier(parseFloat(e.target.value))}
                disabled={!isManualSimulation}
                className="w-full accent-[#f59e0b] bg-[#111216] h-1 rounded-lg appearance-none cursor-pointer border border-[#1f2937]"
              />
              <div className="flex justify-between text-[9px] text-gray-500 mt-1">
                <span>0.5x (Light)</span>
                <span>1.0x (Normal)</span>
                <span>2.5x (Heavy)</span>
              </div>
            </div>

            {/* Wind Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-gray-400">Wind Dispersion</span>
                <span className="text-[#00f3ff] font-mono font-bold">{manualWindSpeed.toFixed(1)} m/s</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={manualWindSpeed}
                onChange={(e) => setManualWindSpeed(parseFloat(e.target.value))}
                disabled={!isManualSimulation}
                className="w-full accent-[#00f3ff] bg-[#111216] h-1 rounded-lg appearance-none cursor-pointer border border-[#1f2937]"
              />
              <div className="flex justify-between text-[9px] text-gray-500 mt-1">
                <span>0 m/s (Still)</span>
                <span>4.0 m/s (Breeze)</span>
                <span>15 m/s (Gale)</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. REAL-TIME ALERT */}
        <div className="bg-[#2a1315] border border-[#ff3b30]/30 rounded-xl overflow-hidden">
          <div className="bg-[#ff3b30]/10 p-3 flex items-center gap-2 border-b border-[#ff3b30]/20">
            <AlertTriangle className="w-4 h-4 text-[#ff3b30]" />
            <h4 className="text-[#ff3b30] font-bold text-xs uppercase tracking-wide">REAL-TIME ALERT</h4>
            <div className="ml-auto flex items-center justify-center w-5 h-5 hover:bg-[#ff3b30]/20 rounded cursor-pointer text-[#ff3b30] opacity-80 transition-colors">
              <span className="text-xs">×</span>
            </div>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Status:</span>
              <span className="text-white font-medium">Monitoring Node Cloud</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Est. PM2.5 Average:</span>
              <span className={`font-bold ${currentAvgScore > 75 ? 'text-[#ff3b30]' : currentAvgScore > 45 ? 'text-[#f59e0b]' : 'text-[#39ff14]'}`}>
                {Math.round(currentAvgScore)} µg/m³
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Mitigation Units:</span>
              <span className="text-white font-medium">{interventionsCount} Deployed</span>
            </div>
            
            <button 
              onClick={onShowEcosystem}
              className="w-full mt-4 py-2 bg-[#ff3b30]/10 hover:bg-[#ff3b30]/20 border border-[#ff3b30]/30 text-[#ff3b30] rounded flex items-center justify-center gap-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Zap className="w-3 h-3 animate-pulse" />
              Find Local NGO Solutions
            </button>
          </div>
        </div>

        {/* 3. POLLUTION SOURCE ATTRIBUTION */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em]">
            <Activity className="w-3 h-3" />
            POLLUTION SOURCE ATTRIBUTION
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#a0aabf]">Traffic</span>
                <span className="text-[#f59e0b] font-bold">{trafficPct}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#1f2937] rounded-full overflow-hidden">
                <div className="h-full bg-[#f59e0b] transition-all duration-500" style={{ width: `${trafficPct}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#a0aabf]">Industry</span>
                <span className="text-[#8b5cf6] font-bold">{industryPct}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#1f2937] rounded-full overflow-hidden">
                <div className="h-full bg-[#8b5cf6] transition-all duration-500" style={{ width: `${industryPct}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#a0aabf]">Residential</span>
                <span className="text-[#39ff14] font-bold">{residentialPct}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#1f2937] rounded-full overflow-hidden">
                <div className="h-full bg-[#39ff14] transition-all duration-500" style={{ width: `${residentialPct}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. DIGITAL TWIN SANDBOX */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em]">
            <MapPin className="w-3 h-3" />
            DIGITAL TWIN SANDBOX
          </div>
          <div className="space-y-2">
            <div 
              onClick={() => handleSelect('CaptureUnit')}
              className={`bg-[#181a20] border rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-all duration-300 ${activeIntervention === 'CaptureUnit' ? 'border-[#00f2ff] bg-[#00f2ff]/5 shadow-[0_0_15px_rgba(0,242,255,0.25)]' : 'border-[#2d3342] hover:border-cyan-500/50'}`}
            >
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <Wind className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <div className="text-white text-xs font-bold">Roadside Capture Unit</div>
                <div className="text-[#6b7280] text-[10px]">High local reduction (-35 AQI)</div>
              </div>
            </div>
            
            <div 
              onClick={() => handleSelect('VerticalGarden')}
              className={`bg-[#181a20] border rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-all duration-300 ${activeIntervention === 'VerticalGarden' ? 'border-[#39ff14] bg-[#39ff14]/5 shadow-[0_0_15px_rgba(57,255,20,0.25)]' : 'border-[#2d3342] hover:border-[#39ff14]/50'}`}
            >
              <div className="w-8 h-8 rounded-full bg-[#39ff14]/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-[#39ff14]" />
              </div>
              <div>
                <div className="text-white text-xs font-bold">Vertical Garden Walls</div>
                <div className="text-[#6b7280] text-[10px]">Wide-area, medium reduction (-18 AQI)</div>
              </div>
            </div>
            
            <div 
              onClick={() => handleSelect('Biofilter')}
              className={`bg-[#181a20] border rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-all duration-300 ${activeIntervention === 'Biofilter' ? 'border-[#f59e0b] bg-[#f59e0b]/5 shadow-[0_0_15px_rgba(245,158,11,0.25)]' : 'border-[#2d3342] hover:border-[#f59e0b]/50'}`}
            >
               <div className="w-8 h-8 rounded-full bg-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
                <Activity className="w-4 h-4 text-[#f59e0b]" />
              </div>
              <div>
                <div className="text-white text-xs font-bold">Algae Biofilters</div>
                <div className="text-[#6b7280] text-[10px]">Medium local reduction (-22 AQI)</div>
              </div>
            </div>
          </div>
          {interventionsCount > 0 && (
            <div className="text-[#39ff14] text-[10px] font-bold uppercase tracking-wider pl-1 pt-1">
              Active Deployments: {interventionsCount}
            </div>
          )}
        </div>

        {/* 5. Action Button */}
        <button 
          onClick={onGenerateReport}
          className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wide transition-all shadow-[0_4px_14px_0_rgba(79,70,229,0.39)] cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          GENERATE OFFICIAL STRATEGY REPORT
        </button>

        {/* 6. IMPACT ANALYTICS */}
        <div className="space-y-3 pb-6">
          <div className="text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em]">
            IMPACT ANALYTICS
          </div>
          {/* Dynamic Recharts Trend Sparkline */}
          <div className="h-16 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111216', border: '1px solid #1f2937', borderRadius: '8px', color: '#fff', fontSize: '10px' }}
                  itemStyle={{ color: '#06b6d4' }}
                  labelStyle={{ display: 'none' }}
                  cursor={{ stroke: '#1f2937', strokeWidth: 1, strokeDasharray: '3 3' }}
                />
                <Area type="monotone" dataKey="avgCo2" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorAqi)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-2 text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em] pt-4 border-t border-[#1f2937]">
            <Zap className="w-3 h-3" />
            AI STRATEGIC CAPTURE
          </div>
          <p className="text-[10px] text-gray-400 italic pl-1 leading-relaxed">
            Mitigation unit deployment actively flattens localized peaks. System modeling shows immediate microclimate AQI cooling offsets.
          </p>
        </div>

      </div>
    </div>
  );

  function isManual() {
    return isManualSimulation ? 'bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/40' : 'text-gray-500 hover:text-gray-300';
  }

  function notIsManual() {
    return !isManualSimulation ? 'bg-[#1f2937] text-white' : 'text-gray-500 hover:text-gray-300';
  }
};
