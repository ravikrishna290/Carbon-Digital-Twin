import React, { useState } from 'react';
import { Activity } from 'lucide-react';
import type { InterventionType } from '../engines/co2Calculator';
import { LuminousCard } from './LuminousCard';
import { ShinyText } from './ShinyText';
import { AnimatedButton } from './AnimatedButton';
import ElectricBorder from './ElectricBorder';

interface VendorDashboardProps {
  onClose: () => void;
  onDeploy?: (type: InterventionType, partnerName: string) => void;
}

const PARTNERS = [
  { name: "Greenpeace India", cat: "NGO", val: "-15 AQI Offset", link: "greenpeace.org/india", phone: "1800 425 0374" },
  { name: "Arappor Iyakkam", cat: "NGO", val: "Civic Audit Grid", link: "arappor.org", phone: "+91 72000 20099" },
  { name: "Poovulagin Nanbargal", cat: "NGO", val: "Climate Action Grid", link: "poovulagu.org", phone: "+91 90949 90900" },
  { name: "CAG Chennai", cat: "NGO", val: "Air Quality Studies", link: "cag.org.in", phone: "+91 44 2435 4458" },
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
];

export const VendorDashboard: React.FC<VendorDashboardProps> = ({ onClose, onDeploy }) => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const filteredPartners = PARTNERS.filter(p => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Clean Energy') return p.cat === 'Clean Energy' || p.cat === 'Clean Tech';
    if (activeTab === 'NGO') return p.cat === 'NGO';
    if (activeTab === 'Conservation') return p.cat === 'Conservation';
    if (activeTab === 'Circular Economy') return p.cat === 'Circular Economy';
    return true;
  });

  const getInterventionType = (cat: string): InterventionType => {
    if (cat === 'NGO' || cat === 'Conservation') return 'VerticalGarden';
    if (cat === 'Clean Energy' || cat === 'Clean Tech') return 'CaptureUnit';
    return 'Biofilter';
  };

  return (
    <div className="w-full h-full bg-ecotech-forestblack flex flex-col relative overflow-hidden animate-in fade-in duration-300">
       {/* Header */}
       <div className="p-10 border-b border-ecotech-darkborder relative bg-ecotech-forestblack">
          <div className="absolute top-7 right-8">
             <AnimatedButton label="Back to Twin" onClick={onClose} color="#E4DEBE" />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <Activity className="text-ecotech-beige w-8 h-8"/>
            <h2 className="text-4xl font-black text-ecotech-cream uppercase tracking-tight">
              The <ShinyText text="Ecosystem Grid" speed={4} />
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-ecotech-forestgray p-4 rounded-xl border border-ecotech-darkborder shadow-xl">
              <div className="text-3xl font-black text-ecotech-cream">15+</div>
              <div className="text-[10px] text-ecotech-beige/50 font-bold uppercase tracking-wider mt-1">Verified Partners</div>
            </div>
            <div className="bg-ecotech-forestgray p-4 rounded-xl border border-ecotech-darkborder shadow-xl">
              <div className="text-3xl font-black text-ecotech-green">3</div>
              <div className="text-[10px] text-ecotech-beige/50 font-bold uppercase tracking-wider mt-1">Operational Zones</div>
            </div>
            <div className="bg-ecotech-forestgray p-4 rounded-xl border border-ecotech-darkborder shadow-xl">
              <div className="text-3xl font-black text-ecotech-beige">38%</div>
              <div className="text-[10px] text-ecotech-beige/50 font-bold uppercase tracking-wider mt-1">Avg Emission Cut</div>
            </div>
            <div className="bg-ecotech-forestgray p-4 rounded-xl border border-ecotech-darkborder shadow-xl">
              <div className="text-3xl font-black text-ecotech-green">250K+</div>
              <div className="text-[10px] text-ecotech-beige/50 font-bold uppercase tracking-wider mt-1">Active Carbon Nodes</div>
            </div>
          </div>
       </div>

       {/* Filter Tabs */}
       <div className="px-10 py-5 border-b border-ecotech-darkborder flex gap-4 bg-ecotech-forestblack/80 backdrop-blur-md sticky top-0 z-40 overflow-x-auto custom-scrollbar">
          {['All', 'Clean Energy', 'NGO', 'Conservation', 'Circular Economy'].map((tab) => (
             <button 
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                 activeTab === tab 
                   ? 'bg-ecotech-green text-ecotech-cream shadow-[0_0_15px_rgba(40,111,52,0.4)]' 
                   : 'bg-ecotech-forestgray/30 border border-ecotech-darkborder text-ecotech-beige/40 hover:text-ecotech-cream hover:bg-ecotech-forestgray/80'
               }`}
             >
               {tab === 'Clean Energy' ? 'Clean Energy / Tech' : tab}
             </button>
          ))}
       </div>

       {/* Grid */}
       <div className="flex-1 overflow-y-auto p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 custom-scrollbar pb-8">
          {filteredPartners.map((p, i) => (
            <ElectricBorder
              key={i}
              color="#00f3ff"
              speed={0.8}
              chaos={0.08}
              borderRadius={24}
              style={{ width: '100%', height: '340px' }}
            >
              <LuminousCard
                name={p.name}
                cat={p.cat}
                val={p.val}
                phone={p.phone}
                link={p.link}
                onDeploy={() => onDeploy?.(getInterventionType(p.cat), p.name)}
              />
            </ElectricBorder>
          ))}
       </div>
    </div>
  );
};
