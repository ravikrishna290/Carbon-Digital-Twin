import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Brain, Zap, Wrench, Wind, Leaf, Droplet } from 'lucide-react';
import type { AIInsights } from '../services/aiService';
import { getCarbonScoreGrade } from '../engines/co2Calculator';
import type { InterventionType } from '../engines/co2Calculator';

interface RightPanelProps {
  historyData: { time: string; avgCo2: number }[];
  currentAvgScore: number;
  aiInsights: AIInsights | null;
  activeIntervention: InterventionType | null;
  setActiveIntervention: (t: InterventionType | null) => void;
  interventionsCount: number;
}

export const RightPanel = ({ 
  historyData, currentAvgScore, aiInsights, activeIntervention, setActiveIntervention, interventionsCount 
}: RightPanelProps) => {
  const grade = getCarbonScoreGrade(currentAvgScore);
  
  const handleSelect = (t: InterventionType) => {
    if (activeIntervention === t) setActiveIntervention(null);
    else setActiveIntervention(t);
  };
  
  return (
    <div className="w-96 bg-[#13141c] border-l border-[#1f2937] p-6 flex flex-col h-[100vh] shadow-[-5px_0_30px_rgba(0,0,0,0.5)] z-20 overflow-y-auto">
      
      {/* Carbon Score */}
      <div className="bg-[#0a0a0f] rounded-2xl p-4 border border-[#1f2937] mb-6 relative overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f3ff] opacity-5 rounded-full blur-3xl"></div>
        <h3 className="text-gray-400 text-xs tracking-widest uppercase mb-2 font-semibold">City Carbon Grade</h3>
        <div className={`text-5xl font-black mb-1 drop-shadow-lg ${grade === 'A' || grade === 'B' ? 'text-[#39ff14]' : grade === 'C' ? 'text-[#ffaa00]' : 'text-[#ff073a]'}`}>
          {grade}
        </div>
        <div className="text-2xl font-bold text-white mb-1">{Math.round(currentAvgScore)} <span className="text-sm text-gray-500 font-normal">AQI avg</span></div>
      </div>

      {/* Mitigation Sandbox */}
      <div className="mb-6 bg-[#00f3ff]/5 border border-[#00f3ff]/20 rounded-xl p-4">
        <h3 className="text-[#00f3ff] text-xs uppercase tracking-widest font-semibold mb-3 flex items-center gap-2">
          <Wrench className="w-4 h-4" /> Digital Twin Sandbox
        </h3>
        <p className="text-xs text-gray-400 mb-3 leading-relaxed">Select a mitigation strategy to deploy physically modeled simulation interventions onto the map.</p>
        
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => handleSelect('CaptureUnit')}
            className={`flex items-center gap-3 p-2 rounded-lg border transition-all ${activeIntervention === 'CaptureUnit' ? 'bg-[#00f3ff]/20 border-[#00f3ff] shadow-[0_0_15px_rgba(0,243,255,0.4)]' : 'bg-[#1f2937]/50 border-[#1f2937] hover:border-[#00f3ff]/50'}`}
          >
            <div className="w-8 h-8 rounded-full bg-[#00f3ff] text-black flex items-center justify-center shrink-0"><Wind className="w-4 h-4" /></div>
            <div className="text-left w-full">
              <div className="text-xs font-bold text-gray-200">Roadside Capture Unit</div>
              <div className="text-[10px] text-gray-500">High local reduction (-25 AQI)</div>
            </div>
          </button>
          
          <button 
            onClick={() => handleSelect('VerticalGarden')}
            className={`flex items-center gap-3 p-2 rounded-lg border transition-all ${activeIntervention === 'VerticalGarden' ? 'bg-[#39ff14]/20 border-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.4)]' : 'bg-[#1f2937]/50 border-[#1f2937] hover:border-[#39ff14]/50'}`}
          >
            <div className="w-8 h-8 rounded-full bg-[#39ff14] text-black flex items-center justify-center shrink-0"><Leaf className="w-4 h-4" /></div>
            <div className="text-left w-full">
              <div className="text-xs font-bold text-gray-200">Vertical Garden Walls</div>
              <div className="text-[10px] text-gray-500">Wide area, medium reduction</div>
            </div>
          </button>

          <button 
            onClick={() => handleSelect('Biofilter')}
            className={`flex items-center gap-3 p-2 rounded-lg border transition-all ${activeIntervention === 'Biofilter' ? 'bg-[#fff01f]/20 border-[#fff01f] shadow-[0_0_15px_rgba(255,240,31,0.4)]' : 'bg-[#1f2937]/50 border-[#1f2937] hover:border-[#fff01f]/50'}`}
          >
            <div className="w-8 h-8 rounded-full bg-[#fff01f] text-black flex items-center justify-center shrink-0"><Droplet className="w-4 h-4" /></div>
            <div className="text-left w-full">
              <div className="text-xs font-bold text-gray-200">Algae Biofilters</div>
              <div className="text-[10px] text-gray-500">Medium local reduction (-18 AQI)</div>
            </div>
          </button>
        </div>
        
        {interventionsCount > 0 && (
          <div className="mt-4 pt-3 border-t border-[#00f3ff]/20 text-xs text-gray-300">
            Active Deployments: <span className="text-[#39ff14] font-bold">{interventionsCount}</span>
          </div>
        )}
      </div>

      {/* CO2 Trend Graph */}
      <div className="mb-6 flex-shrink-0">
        <h3 className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-3 border-b border-[#1f2937] pb-2">Impact Analytics</h3>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historyData}>
              <defs>
                <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" hide />
              <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#13141c', border: '1px solid #1f2937', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#00f3ff' }}
                labelStyle={{ display: 'none' }}
                cursor={{ stroke: '#1f2937', strokeWidth: 1, strokeDasharray: '3 3' }}
              />
              <Area type="monotone" dataKey="avgCo2" stroke="#00f3ff" strokeWidth={3} fillOpacity={1} fill="url(#colorCo2)" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Explanations */}
      <div className="flex-1 flex flex-col min-h-[150px]">
        <h3 className="text-gray-400 text-xs uppercase tracking-widest font-semibold mb-3 border-b border-[#1f2937] pb-2 flex items-center gap-2">
          <Brain className="w-4 h-4 text-[#00f3ff]" /> Gemini Optimization Analysis
        </h3>
        
        {!aiInsights ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-xs animate-pulse">
            Simulating capture scenarios...
          </div>
        ) : (
          <div className="flex flex-col gap-3 overflow-y-auto pr-2 pb-6">
            <div className="bg-[#00f3ff]/10 border border-[#00f3ff]/30 p-3 rounded-xl flex-shrink-0">
              <p className="text-xs text-[#00f3ff] uppercase tracking-wider mb-2 font-bold flex items-center gap-2">
                <Zap className="w-3 h-3" /> Targeted Strategy
              </p>
              <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1 mb-2">
                {aiInsights.optimizationStrategies.map((os, i) => (
                  <li key={i}>{os}</li>
                ))}
              </ul>
              <div className="text-xs pt-2 border-t border-[#00f3ff]/20">
                <span className="text-gray-400">Predicted Decrease: </span>
                <span className="text-[#39ff14] font-bold">{aiInsights.estimatedReduction}</span>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
