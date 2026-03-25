import React from 'react';
import { Activity, Radio, RefreshCw } from 'lucide-react';

interface LeftPanelProps {
  lastUpdated: Date;
  isRefreshing: boolean;
}

export const LeftPanel: React.FC<LeftPanelProps> = ({ lastUpdated, isRefreshing }) => {
  return (
    <div className="w-80 bg-[#13141c] border-r border-[#1f2937] p-6 flex flex-col h-full shadow-[5px_0_30px_rgba(0,0,0,0.5)] z-20">
      <div className="flex items-center gap-3 mb-8">
        <Activity className="w-8 h-8 text-[#00f3ff]" />
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00f3ff] to-[#39ff14]">
          CarbonTwin Engine
        </h1>
      </div>

      <div className="bg-[#0a0a0f] rounded-xl p-4 border border-[#1f2937] mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm">System Status</span>
          <span className="flex items-center gap-2 text-[#39ff14] text-xs font-bold uppercase tracking-wider">
            <Radio className="w-3 h-3 animate-pulse" /> Live Feed
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">Last Synced</span>
          <span className="text-gray-300 font-mono">{lastUpdated.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="flex-1">
        <h3 className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-4 border-b border-[#1f2937] pb-2">Operations Log</h3>
        <div className="flex flex-col gap-3">
           <div className="bg-[#1f2937]/30 p-3 rounded-lg text-xs font-mono text-gray-400 flex justify-between">
             <span>&gt; OpenAQ Nodes</span> <span className="text-[#39ff14]">OK</span>
           </div>
           <div className="bg-[#1f2937]/30 p-3 rounded-lg text-xs font-mono text-gray-400 flex justify-between">
             <span>&gt; TomTom Traffic API</span> <span className="text-[#39ff14]">OK</span>
           </div>
           <div className="bg-[#1f2937]/30 p-3 rounded-lg text-xs font-mono text-gray-400 flex justify-between">
             <span>&gt; Weather Modifiers</span> <span className="text-[#39ff14]">OK</span>
           </div>
           <div className="bg-[#1f2937]/30 p-3 rounded-lg text-xs font-mono text-gray-400 flex justify-between">
             <span>&gt; Clustering Engine</span> <span className="text-blue-400">ACTIVE</span>
           </div>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-[#1f2937] flex items-center gap-3 text-gray-400 text-sm">
        <RefreshCw className={`w-4 h-4 text-[#00f3ff] ${isRefreshing ? 'animate-spin' : ''}`} />
        <span>Auto-refreshing (5s interval)</span>
      </div>
    </div>
  );
};
