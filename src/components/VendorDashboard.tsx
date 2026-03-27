import React from 'react';
import { Phone, Globe, ExternalLink, Activity } from 'lucide-react';

interface VendorDashboardProps {
  onClose: () => void;
}

export const VendorDashboard: React.FC<VendorDashboardProps> = ({ onClose }) => {
  return (
    <div className="w-full min-h-screen bg-[#050508] flex flex-col relative overflow-hidden animate-in fade-in duration-300">
       {/* Header */}
       <div className="p-10 border-b border-[#1f2937] relative bg-[#0a0a0f]">
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors text-2xl z-50 flex items-center gap-2 text-sm font-bold uppercase tracking-widest bg-white/5 px-4 py-2 rounded-lg"
          >
            ✕ Back to Twin
          </button>
          <div className="flex items-center gap-4 mb-4">
            <Activity className="text-cyan-400 w-8 h-8"/>
            <h2 className="text-4xl font-black text-white uppercase tracking-tight">The Ecosystem Grid</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342] shadow-xl">
              <div className="text-3xl font-black text-cyan-400">12+</div>
              <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Verified Partners</div>
            </div>
            <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342] shadow-xl">
              <div className="text-3xl font-black text-[#f59e0b]">3</div>
              <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Operational Zones</div>
            </div>
            <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342] shadow-xl">
              <div className="text-3xl font-black text-[#39ff14]">34%</div>
              <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Avg Emission Cut</div>
            </div>
            <div className="bg-[#181a20] p-4 rounded-xl border border-[#2d3342] shadow-xl">
              <div className="text-3xl font-black text-[#8b5cf6]">200K+</div>
              <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Active Carbon Nodes</div>
            </div>
          </div>
       </div>

       {/* Filter Tabs */}
       <div className="px-10 py-5 border-b border-[#1f2937]/50 flex gap-8 bg-[#0a0a0f]/80 backdrop-blur-md sticky top-0 z-40 overflow-x-auto custom-scrollbar">
          <button className="text-cyan-400 text-xs font-bold uppercase tracking-widest border-b-2 border-cyan-400 pb-2 w-max shrink-0">All Enterprise Partners</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-widest pb-2 transition-colors w-max shrink-0">Clean Energy</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-widest pb-2 transition-colors w-max shrink-0">Non-Profits (NGO)</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-widest pb-2 transition-colors w-max shrink-0">Ecology Conservation</button>
          <button className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase tracking-widest pb-2 transition-colors w-max shrink-0">Circular Economy</button>
       </div>

       {/* Grid */}
       <div className="flex-1 overflow-y-auto p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 custom-scrollbar pb-32">
          {[
            { name: "Greenpeace India", cat: "NGO", val: "-15 AQI Offset", link: "greenpeace.org/india", phone: "1800 425 0374" },
            { name: "Kabadiwalla Connect", cat: "Circular Economy", val: "Methane Offset: 24%", link: "kabadiwallaconnect.in", phone: "+91 80561 02123" },
            { name: "Exnora International", cat: "Conservation", val: "Water Body Revival", link: "exnorainternational.org", phone: "+91 44 2866 2266" },
            { name: "Ramky Enviro", cat: "Clean Tech", val: "Zero Waste Tech", link: "ramkyenviroengineers.com", phone: "1800 120 8696" },
            { name: "Env. Foundation India", cat: "NGO", val: "Ecology Sync Grid", link: "indiaenvironment.org", phone: "+91 99402 01243" },
            { name: "SunEdison Chennai", cat: "Clean Energy", val: "MegaWatt Solar", link: "sunedisoninfra.com", phone: "+91 44 4299 9000" },
            { name: "Urbaser Sumeet", cat: "Circular Economy", val: "City Sweep Fleet", link: "urbasersumeet.in", phone: "+91 44 4567 8901" },
            { name: "Chennai Trekking Club", cat: "Conservation", val: "Afforestation Data", link: "chennaitrekkers.org", phone: "+91 98840 98840" },
            { name: "Carbon Masters", cat: "Clean Energy", val: "Biogas Conversion", link: "carbonmasters.co.in", phone: "+91 80 2341 5780" },
            { name: "ITC WOW (Well Being)", cat: "NGO", val: "Plastic Mitigation", link: "itcportal.com/wow", phone: "1800 425 2444" },
            { name: "Nizhal (Tree Trust)", cat: "Conservation", val: "Canopy Indexing", link: "nizhal.org", phone: "+91 98402 10101" },
            { name: "WayCool Foods", cat: "Circular Economy", val: "Agri-Carbon Reduction", link: "waycool.in", phone: "+91 1800 599 9090" }
          ].map((p, i) => (
            <div key={i} className="bg-[#111216] border border-[#2d3342] hover:border-cyan-500/50 p-6 rounded-2xl transition-all hover:bg-[#181a20] hover:shadow-[0_10px_30px_rgba(0,243,255,0.05)] cursor-pointer group flex flex-col relative h-[320px]">
              
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-white/5 border border-white/10 text-white/80 text-[10px] font-bold tracking-widest uppercase rounded-md">{p.cat}</span>
              </div>
              
              <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wide group-hover:text-cyan-400 transition-colors w-[85%]">{p.name}</h3>
              
              <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase rounded mb-6 w-max">
                Yield: {p.val}
              </div>

              <div className="flex flex-col gap-3 mt-auto mb-6 bg-black/40 p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-3 text-sm text-gray-400">
                   <Phone className="w-4 h-4 text-emerald-400" />
                   <span className="font-mono tracking-wider">{p.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400 group-hover:text-cyan-300 transition-colors">
                   <Globe className="w-4 h-4 text-cyan-400" />
                   <a href={`https://${p.link}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline">
                      {p.link} <ExternalLink className="w-3 h-3 opacity-50" />
                   </a>
                </div>
              </div>
              
              <div className="flex items-center mt-auto border-t border-white/5 pt-4">
                <button className="w-full py-3 bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-white hover:text-black transition-all text-center">
                   Deploy Integration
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
