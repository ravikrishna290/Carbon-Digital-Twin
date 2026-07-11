import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Info } from 'lucide-react';
import type { PageRoute } from '../App';

interface HowItWorksProps {
  onNavigate: (page: PageRoute) => void;
}

type LayerType = 'data' | 'intelligence' | 'simulation';

export const HowItWorks: React.FC<HowItWorksProps> = ({ onNavigate }) => {
  const [activeLayer, setActiveLayer] = useState<LayerType>('data');

  const layersInfo = {
    data: {
      tag: "DATA LAYER FOCUS",
      title: "Real-Time Spectral Ingestion",
      desc: "Our proprietary ingestion pipeline consumes vast amounts of topological and environmental data at sub-second latency. We do not rely on static historical averages; CarbonTwin AI interfaces directly with global open-source sensor grids, satellite spectrometry, and localized IoT hardware to build a breathing, living map of your city's atmosphere.",
      bullets: [
        "OpenAQ Global API Integration (1M+ events/hr)",
        "Sub-meter PM2.5, NO2, and CO2 mass density parsing",
        "Automated data sanitization and continuous gap-filling algorithms"
      ],
      stats: {
        bigNumber: "1.04B",
        bigLabel: "NODES PROCESSED",
        status: "OK",
        statusSub: "Latency < 14ms"
      },
      img1: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop", // Circuit board
      img2: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop" // Matrix code
    },
    intelligence: {
      tag: "INTELLIGENCE LAYER FOCUS",
      title: "Neural Optimization Protocol",
      desc: "Raw logs are instantly streamed into a distributed Transformer cluster. Here, atmospheric noise is filtered and thermodynamic anomalies are detected within milliseconds. The engine simultaneously tests thousands of policy interventions to generate precise mitigation strategies.",
      bullets: [
        "LLaMA-3 / Gemini fallback architectural resilience",
        "Generative mitigation (traffic rerouting, industrial halting)",
        "Predictive hotspot formation forecasting up to 48 hours"
      ],
      stats: {
        bigNumber: "2.4M",
        bigLabel: "MITIGATIONS/SEC",
        status: "99.8%",
        statusSub: "Model Accuracy"
      },
      img1: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop", // Abstract AI brain 
      img2: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop" // Servers
    },
    simulation: {
      tag: "SIMULATION LAYER FOCUS",
      title: "Volumetric Digital Twin",
      desc: "The output of the Intelligence layer is mapped onto a high-fidelity WebGL physical city mesh. Using Cesium and custom shaders, volumetric gas plumes are rendered in true 3D space, allowing urban planners to visually understand airflow and emission impacts.",
      bullets: [
        "Photorealistic 3D building topologies via OpenStreetMap",
        "Dynamically calculated gaussian plume dispersal falloff",
        "Interactive geospatial UI with real-time feedback loops"
      ],
      stats: {
        bigNumber: "1:1",
        bigLabel: "CITY REPLICA",
        status: "14",
        statusSub: "Overlays Rendered"
      },
      img1: "https://images.unsplash.com/photo-1627913346452-9d33261ea9bd?q=80&w=2070&auto=format&fit=crop", // 3D tech / polygon
      img2: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop" // Map rendering
    }
  };

  const activeContent = layersInfo[activeLayer];

  return (
    <div className="min-h-screen bg-ecotech-forestblack text-ecotech-cream font-sans selection:bg-ecotech-green selection:text-ecotech-cream overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-ecotech-forestblack"></div>
        {/* Animated Orbs based on active layer */}
        <motion.div 
          animate={{ 
            backgroundColor: activeLayer === 'data' ? 'rgba(40, 111, 52, 0.25)' : activeLayer === 'intelligence' ? 'rgba(228, 222, 190, 0.25)' : 'rgba(250, 249, 240, 0.15)',
            scale: [1, 1.2, 1] 
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-1/4 w-[800px] h-[800px] rounded-full blur-[150px]"
        />
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay"></div>
      </div>

      {/* Nav */}
      <nav className="relative z-50 px-8 py-6 max-w-7xl mx-auto flex items-center justify-between">
        <button 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 text-ecotech-beige hover:text-ecotech-cream transition-colors group outline-none cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold tracking-widest uppercase text-[10px] md:text-sm">Back to Hub</span>
        </button>
        <button className="flex items-center gap-2 text-ecotech-beige/40 text-sm hover:text-ecotech-cream transition-colors cursor-pointer">
           <Info className="w-4 h-4" /> System Specs
        </button>
      </nav>

      <main className="relative z-10 pt-16 pb-32 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-ecotech-cream via-ecotech-cream to-ecotech-beige/40"
          >
            Urban Equilibrium
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-ecotech-beige/80 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Explore the hyper-complex, tri-layered deep-tech stack powering the CarbonTwin AI simulation engine. Designed for unparalleled speed and fidelity.
          </motion.p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-20 relative z-20">
          {(['data', 'intelligence', 'simulation'] as LayerType[]).map((layer) => (
            <button
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={`px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                activeLayer === layer 
                  ? 'bg-ecotech-green border-ecotech-green text-ecotech-cream shadow-[0_0_20px_rgba(40,111,52,0.4)]' 
                  : 'bg-ecotech-forestgray/30 border-ecotech-darkborder text-ecotech-beige/40 hover:text-ecotech-cream hover:border-ecotech-beige'
              }`}
            >
              {layer} Layer
            </button>
          ))}
        </div>

        {/* Content Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLayer}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Left Column (Text & Bullets) */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="inline-block px-3 py-1 bg-ecotech-green/20 border border-ecotech-green/30 text-ecotech-beige text-[10px] uppercase font-bold tracking-widest rounded-full mb-6">
                {activeContent.tag}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-ecotech-cream to-ecotech-beige/40 mb-6 leading-tight">
                {activeContent.title}
              </h2>
              <p className="text-ecotech-beige/80 text-lg leading-relaxed mb-10">
                {activeContent.desc}
              </p>
              
              <div className="flex flex-col gap-4">
                {activeContent.bullets.map((bullet, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-ecotech-green/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-ecotech-green"></div>
                    </div>
                    <span className="text-ecotech-beige/90 text-sm md:text-base font-medium leading-relaxed">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (Bento Grid) */}
            <div className="lg:col-span-6 grid grid-cols-2 grid-rows-2 gap-4 h-[500px]">
              {/* Top Left Image */}
              <div className="row-span-1 col-span-1 rounded-[2rem] overflow-hidden relative border border-ecotech-darkborder group bg-ecotech-forestgray shadow-[0_0_30px_rgba(40,111,52,0.03)]">
                <img 
                  src={activeContent.img1} 
                  alt={activeContent.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 mix-blend-screen grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ecotech-forestblack/80 to-transparent"></div>
              </div>

              {/* Top Right Big Stat */}
              <div className="row-span-1 col-span-1 rounded-[2rem] bg-gradient-to-br from-ecotech-forestgray to-ecotech-forestblack border border-ecotech-darkborder p-8 flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-ecotech-green/10 blur-[50px] rounded-full group-hover:bg-ecotech-green/20 transition-colors duration-500"></div>
                <div className="text-4xl md:text-6xl font-black text-ecotech-cream relative z-10">{activeContent.stats.bigNumber}</div>
                <div className="text-[10px] md:text-xs font-bold text-ecotech-beige/40 uppercase tracking-widest mt-2 relative z-10">{activeContent.stats.bigLabel}</div>
              </div>

              {/* Bottom Left System OK Box */}
              <div className="row-span-1 col-span-1 rounded-[2rem] bg-ecotech-forestgray border border-ecotech-darkborder p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-ecotech-green to-transparent"></div>
                <div>
                  <div className="text-[10px] font-bold text-ecotech-beige/40 uppercase tracking-widest mb-1">SYSTEM STATUS</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-ecotech-cream drop-shadow-[0_0_15px_rgba(250,249,240,0.2)]">{activeContent.stats.status}</div>
                  <div className="text-xs font-medium text-ecotech-beige/50 mt-1">{activeContent.stats.statusSub}</div>
                </div>
              </div>

              {/* Bottom Right Image */}
              <div className="row-span-1 col-span-1 rounded-[2rem] overflow-hidden relative border border-ecotech-darkborder group bg-ecotech-forestgray">
                <img 
                  src={activeContent.img2} 
                  alt="System Detail" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700 grayscale"
                />
                <div className="absolute inset-0 bg-ecotech-forestblack/40 mix-blend-overlay group-hover:bg-transparent transition-colors"></div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};
