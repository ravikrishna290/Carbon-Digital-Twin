import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Activity, Compass, Layers, Cpu, RadioTower } from 'lucide-react';
import type { PageRoute } from '../App';

interface HowItWorksProps {
  onNavigate: (page: PageRoute) => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onNavigate }) => {
  const steps = [
    {
      icon: <RadioTower className="w-8 h-8 text-[#00f2ff]" />,
      title: "Data Ingestion Grid",
      description: "Over 200,000 hyper-local IoT sensors and multi-spectral satellite relays continuously pipe sub-second emissions telemetry into our core thermodynamic engine."
    },
    {
      icon: <Cpu className="w-8 h-8 text-[#61ff97]" />,
      title: "Neural Processing",
      description: "Raw logs are cleaned via massive-scale Transformer algorithms to filter atmospheric noise, instantly identifying thermodynamic anomalies and toxic gas accumulations."
    },
    {
      icon: <Layers className="w-8 h-8 text-[#00dbe7]" />,
      title: "Volumetric Rendering",
      description: "Our proprietary WebGL renderer extrapolates 2D geographic data arrays into a 3D volumetric heatmap, projecting precise plume dispersal paths over the physical city mesh."
    },
    {
      icon: <Compass className="w-8 h-8 text-[#ffd1c6]" />,
      title: "Generative Strategy",
      description: "When hot spots are identified, the AI sandbox simulates thousands of mitigation interventions (e.g. traffic rerouting, industrial halts) to find the optimal human-level solution."
    }
  ];

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-sans selection:bg-[#00f2ff] selection:text-[#002022] overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#0e0e0e]"></div>
        {/* Animated Glowing Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-900/50 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-900/40 rounded-full blur-[150px]"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center">
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-cyan-400 hover:text-white transition-colors group outline-none"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold tracking-widest uppercase text-sm">Back to Hub</span>
          </button>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 font-bold uppercase tracking-widest text-xs mb-6">System Architecture</div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#61ff97]">Engine</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#b9cacb] max-w-3xl mx-auto leading-relaxed">
            Understanding the pipeline from atmospheric sensor ingestion down to automated policy generation.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 hover:border-[#00f2ff]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                <div className="w-24 h-24 shrink-0 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center relative group-hover:scale-105 transition-transform duration-500">
                   <div className="absolute inset-0 bg-[#00f2ff]/5 rounded-2xl group-hover:bg-[#00f2ff]/20 transition-colors"></div>
                   {step.icon}
                   {/* Step Number Badge */}
                   <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#00f2ff] text-[#002022] font-black flex items-center justify-center text-sm shadow-[0_0_15px_rgba(0,242,255,0.5)]">
                     {index + 1}
                   </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-3xl font-bold mb-4 text-white group-hover:text-[#00f2ff] transition-colors">{step.title}</h3>
                  <p className="text-[#b9cacb] text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 text-center bg-gradient-to-br from-[#2a2a2a] to-[#131313] p-16 rounded-[3rem] border border-white/10 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-[#00f2ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <Activity className="w-16 h-16 text-[#61ff97] mx-auto mb-8 animate-pulse relative z-10" />
          <h2 className="text-4xl md:text-5xl font-black mb-8 relative z-10">Experience the Engine.</h2>
          <button 
            onClick={() => onNavigate('dashboard')}
            className="relative z-10 bg-white text-[#131313] font-black px-12 py-5 rounded-full hover:scale-105 active:scale-95 glow-primary transition-all duration-300 text-lg uppercase tracking-wider"
          >
            Launch The Sandbox
          </button>
        </motion.div>
      </main>
    </div>
  );
};
