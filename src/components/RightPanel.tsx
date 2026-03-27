import { 
  Zap, 
  Wind,
  AlertTriangle,
  MapPin,
  Activity,
  FileText
} from 'lucide-react';

interface RightPanelProps {
  onShowEcosystem: () => void;
  onGenerateReport: () => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({ onShowEcosystem, onGenerateReport }) => {
  return (
    <div className="w-[360px] bg-[#111216] border-l border-[#1f2937] flex flex-col h-full shadow-[-5px_0_30px_rgba(0,0,0,0.5)] z-20 font-inter overflow-y-auto custom-scrollbar">
      
      {/* 1. Header */}
      <div className="p-4 border-b border-[#1f2937] text-center">
        <h3 className="text-[#565f73] text-[10px] font-bold uppercase tracking-[0.2em]">CITY CARBON GRADE</h3>
      </div>

      <div className="p-4 space-y-5">
        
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
              <span className="text-[#a0aabf]">Location:</span>
              <span className="text-white font-medium">North Chennai Zone (0)</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Est. PM2.5:</span>
              <span className="text-[#ff3b30] font-bold">176 µg/m³</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Spike:</span>
              <span className="text-white font-medium">+88% from normal</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Time:</span>
              <span className="text-white font-medium">03:20 AM</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Possible Cause:</span>
              <span className="text-white font-medium">Industrial Activity</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#a0aabf]">Confidence:</span>
              <span className="text-[#39ff14] font-medium">High (CBCP Authenticated)</span>
            </div>
            
            <button 
              onClick={onShowEcosystem}
              className="w-full mt-4 py-2 bg-[#ff3b30]/10 hover:bg-[#ff3b30]/20 border border-[#ff3b30]/30 text-[#ff3b30] rounded flex items-center justify-center gap-2 text-xs font-semibold transition-colors"
            >
              <Zap className="w-3 h-3" />
              Find Local NGO Solutions
            </button>
          </div>
        </div>

        {/* 3. AI RISK FORECAST */}
        <div className="bg-[#1f1e16] border border-[#f59e0b]/30 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#f59e0b]" />
            <h4 className="text-[#f59e0b] font-bold text-xs uppercase tracking-wide">AI RISK FORECAST</h4>
          </div>
          <p className="text-xs text-[#d1d5db] leading-relaxed">
            <span className="text-[#f59e0b] font-bold">⚠ Wind below 2m/s detected.</span> With 11 critical zones active, CO2 accumulation expected in next 2 hours. Recommend issuing industrial idling ban immediately.
          </p>
          <div className="flex items-center gap-2 text-[#4b5563] text-xs font-medium pt-1">
            <Wind className="w-3 h-3" />
            <span>Wind: <span className="text-white">2.1 m/s</span></span>
          </div>
        </div>

        {/* 4. POLLUTION SOURCE ATTRIBUTION */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em]">
            <Activity className="w-3 h-3" />
            POLLUTION SOURCE ATTRIBUTION
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#a0aabf]">Traffic</span>
                <span className="text-[#f59e0b] font-bold">65%</span>
              </div>
              <div className="w-full h-1.5 bg-[#1f2937] rounded-full overflow-hidden">
                <div className="h-full bg-[#f59e0b]" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#a0aabf]">Industry</span>
                <span className="text-[#8b5cf6] font-bold">22%</span>
              </div>
              <div className="w-full h-1.5 bg-[#1f2937] rounded-full overflow-hidden">
                <div className="h-full bg-[#8b5cf6]" style={{ width: '22%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#a0aabf]">Residential</span>
                <span className="text-[#39ff14] font-bold">13%</span>
              </div>
              <div className="w-full h-1.5 bg-[#1f2937] rounded-full overflow-hidden">
                <div className="h-full bg-[#39ff14]" style={{ width: '13%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. DIGITAL TWIN SANDBOX */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em]">
            <MapPin className="w-3 h-3" />
            DIGITAL TWIN SANDBOX
          </div>
          <div className="space-y-2">
            <div className="bg-[#181a20] border border-[#2d3342] rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:border-cyan-500/50 transition-colors">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <Wind className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <div className="text-white text-xs font-bold">Roadside Capture Unit</div>
                <div className="text-[#6b7280] text-[10px]">High local reduction (-25 AQI)</div>
              </div>
            </div>
            
            <div className="bg-[#181a20] border border-[#2d3342] rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:border-[#39ff14]/50 transition-colors">
              <div className="w-8 h-8 rounded-full bg-[#39ff14]/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-[#39ff14]" />
              </div>
              <div>
                <div className="text-white text-xs font-bold">Vertical Garden Walls</div>
                <div className="text-[#6b7280] text-[10px]">Wide-area, medium reduction</div>
              </div>
            </div>
            
            <div className="bg-[#181a20] border border-[#2d3342] rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:border-[#f59e0b]/50 transition-colors">
               <div className="w-8 h-8 rounded-full bg-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
                <Activity className="w-4 h-4 text-[#f59e0b]" />
              </div>
              <div>
                <div className="text-white text-xs font-bold">Algae Biofilters</div>
                <div className="text-[#6b7280] text-[10px]">Medium local reduction (-11 AQI)</div>
              </div>
            </div>
          </div>
        </div>

        {/* 6. Action Button */}
        <button 
          onClick={onGenerateReport}
          className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wide transition-all shadow-[0_4px_14px_0_rgba(79,70,229,0.39)]"
        >
          <FileText className="w-4 h-4" />
          GENERATE OFFICIAL STRATEGY REPORT
        </button>

        {/* 7. IMPACT ANALYTICS */}
        <div className="space-y-3 pb-6">
          <div className="text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em]">
            IMPACT ANALYTICS
          </div>
          {/* Mock Area Chart */}
          <div className="h-16 w-full relative overflow-hidden flex items-end">
            <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="w-full h-full text-cyan-500/30 fill-current border-b border-cyan-500">
               <path d="M0,30 L0,20 Q10,10 20,22 T40,15 T60,25 T80,18 T100,5 L100,30 Z" />
            </svg>
            <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="absolute top-0 w-full h-full text-cyan-400 stroke-current fill-none">
               <path d="M0,20 Q10,10 20,22 T40,15 T60,25 T80,18 T100,5" strokeWidth="1" />
            </svg>
          </div>
          <div className="flex items-center gap-2 text-[#565f73] text-[10px] font-bold uppercase tracking-[0.15em] pt-4 border-t border-[#1f2937]">
            <Zap className="w-3 h-3" />
            GEMINI AI STRATEGIES
          </div>
        </div>

      </div>
    </div>
  );
};
