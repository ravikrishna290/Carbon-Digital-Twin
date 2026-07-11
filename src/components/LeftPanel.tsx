import React from 'react';
import { 
  Activity, 
  ChevronRight, 
  Zap,
  RefreshCw,
  Compass
} from 'lucide-react';

interface LeftPanelProps {
  onShowEcosystem: () => void;
  onHome?: () => void;
  onShowRouting?: () => void;
  apiStatus?: {
    openWeather: 'OK' | 'ERROR';
    openAq: 'OK' | 'ERROR';
    tomTom: 'OK' | 'ERROR';
  };
}

export const LeftPanel: React.FC<LeftPanelProps> = ({ onShowEcosystem, onHome, onShowRouting, apiStatus }) => {
  return (
    <div className="w-64 bg-[#111216] border-r border-[#1f2937] flex flex-col h-full shadow-[5px_0_30px_rgba(0,0,0,0.5)] z-20 font-inter">
      {/* CarbonTwin Engine Title/Logo */}
      <button 
        onClick={onHome}
        className="p-5 flex items-center gap-3 border-b border-[#1f2937] hover:bg-white/5 transition-colors cursor-pointer w-full text-left"
      >
        <Activity className="w-6 h-6 text-cyan-400" />
        <span className="text-white font-bold text-lg tracking-wide">CarbonTwin Engine</span>
      </button>

      <div className="p-5 space-y-4 border-b border-[#1f2937]">
        <div className="flex justify-between items-center">
          <span className="text-[#a0aabf] text-xs font-medium">System Status</span>
          <span className="text-[#39ff14] text-xs font-bold flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39ff14] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39ff14]"></span>
            </span>
            LIVE FEED
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[#a0aabf] text-xs font-medium">Last Synced</span>
          <span className="text-white text-xs font-mono font-bold">{new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="p-5 flex-1 overflow-y-auto">
        <h3 className="text-[#a0aabf] text-[10px] font-bold tracking-[0.1em] uppercase mb-4">OPERATIONS LOG</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center group cursor-default">
            <div className="flex items-center gap-2 text-[#6b7280] group-hover:text-white transition-colors">
              <ChevronRight className="w-3 h-3" />
              <span className="text-xs font-medium">OpenAQ Nodes</span>
            </div>
            <span className={`${apiStatus?.openAq === 'OK' ? 'text-[#39ff14]' : 'text-[#ff3b30]'} text-[10px] font-bold`}>
              {apiStatus?.openAq ?? 'OK'}
            </span>
          </div>

          <div className="flex justify-between items-center group cursor-default">
            <div className="flex items-center gap-2 text-[#6b7280] group-hover:text-white transition-colors">
              <ChevronRight className="w-3 h-3" />
              <span className="text-xs font-medium">TomTom Traffic API</span>
            </div>
            <span className={`${apiStatus?.tomTom === 'OK' ? 'text-[#39ff14]' : 'text-[#ff3b30]'} text-[10px] font-bold`}>
              {apiStatus?.tomTom ?? 'OK'}
            </span>
          </div>

          <div className="flex justify-between items-center group cursor-default">
            <div className="flex items-center gap-2 text-[#6b7280] group-hover:text-white transition-colors">
              <ChevronRight className="w-3 h-3" />
              <span className="text-xs font-medium">Weather Modifiers</span>
            </div>
            <span className={`${apiStatus?.openWeather === 'OK' ? 'text-[#39ff14]' : 'text-[#ff3b30]'} text-[10px] font-bold`}>
              {apiStatus?.openWeather ?? 'OK'}
            </span>
          </div>

          <div className="flex justify-between items-center group cursor-default">
            <div className="flex items-center gap-2 text-[#6b7280] group-hover:text-white transition-colors">
              <ChevronRight className="w-3 h-3" />
              <span className="text-xs font-medium">Clustering Engine</span>
            </div>
            <span className="text-cyan-400 text-[10px] font-bold tracking-wider">ACTIVE</span>
          </div>
        </div>
      </div>

      <div className="p-5 border-t border-[#1f2937] space-y-3">
        <button 
          onClick={onShowRouting}
          className="w-full py-3 bg-[#1e2336] hover:bg-[#252a40] text-[#a0aabf] hover:text-white rounded-lg flex items-center justify-center gap-3 transition-colors text-xs font-semibold cursor-pointer"
        >
          <Compass className="w-4 h-4 text-cyan-400" />
          Eco Route Planner
        </button>

        <button 
          onClick={onShowEcosystem}
          className="w-full py-3 bg-[#1e2336] hover:bg-[#252a40] text-[#a0aabf] hover:text-white rounded-lg flex items-center justify-center gap-3 transition-colors text-xs font-semibold cursor-pointer"
        >
          <Zap className="w-4 h-4 text-cyan-400" />
          Solutions Ecosystem
        </button>

        <div className="flex items-center gap-2 text-[#565f73] text-[10px] font-medium justify-center pt-2">
          <RefreshCw className="w-3 h-3 animate-spin" />
          Auto-refreshing (5s interval)
        </div>
      </div>
    </div>
  );
};
