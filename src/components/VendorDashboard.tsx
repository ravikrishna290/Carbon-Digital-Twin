import React from 'react';

interface VendorDashboardProps {
  onClose: () => void;
}

export const VendorDashboard: React.FC<VendorDashboardProps> = ({ onClose }) => {
  return (
    <div className="w-full max-w-5xl bg-[#111216] border border-[#1f2937] rounded-2xl flex flex-col h-[90vh] md:h-full shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-300">
       {/* Header */}
       <div className="p-10 border-b border-[#1f2937] relative">
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors text-2xl"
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
       <div className="px-10 py-4 border-b border-[#1f2937] flex gap-6 bg-[#0a0b0d] overflow-x-auto">
          <button className="text-cyan-400 text-xs font-bold uppercase tracking-wider border-b-2 border-cyan-400 pb-4 w-max shrink-0">All Partners (12)</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors w-max shrink-0">Clean Energy (4)</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors w-max shrink-0">NGOs (3)</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors w-max shrink-0">Conservation (3)</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-wider pb-4 transition-colors w-max shrink-0">Circular Economy (2)</button>
       </div>

       {/* Grid */}
       <div className="flex-1 overflow-y-auto p-10 grid grid-cols-1 md:grid-cols-2 gap-6 custom-scrollbar">
          {[
            { name: "GreenPeace Chennai", cat: "NGO", val: "-15 AQI Integration", link: "greenpeace.org", phone: "+91 44 2432 0211" },
            { name: "EcoEngine Chennai", cat: "Clean Tech", val: "-25 AQI Integration", link: "ecoengine.in", phone: "+91 99887 76655" },
            { name: "SustainLink NGO", cat: "Conservation", val: "Ecology Data Sync", link: "sustainlink.org", phone: "+91 88776 65544" },
            { name: "Madras Waste Mgmt", cat: "Circular Economy", val: "Methane Tracker", link: "mwm.in", phone: "+91 44 2233 4455" }
          ].map((p, i) => (
            <div key={i} className="bg-[#181a20] border border-[#2d3342] hover:border-cyan-500/50 p-6 rounded-2xl transition-all cursor-pointer group flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-[#111216] border border-[#1f2937] text-white text-[10px] font-bold tracking-widest uppercase rounded-full">{p.cat}</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-2 uppercase">{p.name}</h3>
              <div className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase rounded-lg mb-6 w-max">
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
       <div className="p-8 bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border-t border-blue-500/30 flex flex-col md:flex-row justify-between items-center gap-4 shrink-0">
          <div>
            <h4 className="text-white font-black text-xl uppercase tracking-wider">Deploy Your Solutions on the CarbonTwin Grid</h4>
            <div className="text-gray-400 text-xs mt-1">Connect your API, visualize your impact, and join the network.</div>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-6 py-3 bg-transparent border border-gray-500 hover:border-white text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors">
              Learn Architecture
            </button>
            <button onClick={onClose} className="flex-1 md:flex-none px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-[#002022] text-xs font-black uppercase tracking-widest rounded-lg transition-colors shadow-[0_0_15px_rgba(0,243,255,0.4)]">
              Launch Twin
            </button>
          </div>
       </div>
    </div>
  );
};
