import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Globe2, Activity, Shield, Users } from 'lucide-react';
import type { PageRoute } from '../App';

interface AboutUsProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onNavigate }) => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-[#07070a] text-[#e5e2e1] font-sans selection:bg-[#00f2ff] selection:text-[#002022] overflow-x-hidden">
      
      {/* Parallax Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-screen"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070a] via-[#07070a]/80 to-[#07070a]"></div>
        <div className="absolute inset-0 bg-[#00f2ff]/5 mix-blend-overlay"></div>
      </motion.div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#07070a]/60 backdrop-blur-3xl border-b border-white/5 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-[#00f2ff] hover:text-white transition-colors group outline-none"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold tracking-widest uppercase text-[10px] md:text-sm">Back to Hub</span>
          </button>
          <div className="text-white/30 text-xs font-bold uppercase tracking-widest hidden md:block">
            Est. 2024 · Global Intelligence
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* Massive Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-32"
        >
          <div className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-8">
            <span className="text-[#00f2ff] text-xs font-bold uppercase tracking-[0.3em]">The CarbonTwin Story</span>
          </div>
          <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 mb-10">
            Designing <br className="hidden md:block"/> Planetary <span className="text-[#00f2ff]">Scale</span>
          </h1>
          <p className="text-xl md:text-3xl text-[#9aa6ad] max-w-4xl mx-auto leading-relaxed font-light">
            We are a collective of rendering engineers, atmospheric physicists, and machine learning architects building the nervous system of modern cities.
          </p>
        </motion.div>

        {/* Dynamic Image Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[800px] mb-40">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-8 rounded-[3rem] overflow-hidden relative border border-white/10 group"
          >
            <img src="https://images.unsplash.com/photo-1549487211-5321689df9c2?q=80&w=2600&auto=format&fit=crop" alt="Cityscape Network" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[2s]"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-12">
               <h3 className="text-4xl font-bold text-white">Connecting Urban Grids</h3>
            </div>
          </motion.div>
          <div className="md:col-span-4 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex-1 rounded-[3rem] overflow-hidden relative border border-white/10 group"
            >
              <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" alt="Server Hardware" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[2s] grayscale contrast-125"/>
              <div className="absolute inset-0 bg-[#00f2ff]/20 mix-blend-color"></div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex-1 rounded-[3rem] overflow-hidden relative border border-white/10 group bg-[#111119] flex items-center justify-center p-8 text-center"
            >
              <div>
                <Activity className="w-12 h-12 text-[#61ff97] mx-auto mb-4" />
                <div className="text-sm font-bold text-white/50 uppercase tracking-widest mb-2">Platform Engine</div>
                <div className="text-3xl font-black text-white">V3.0.4</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* The Why Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-10"
          >
            <div className="w-20 h-1 bg-gradient-to-r from-[#00f2ff] to-transparent"></div>
            <h2 className="text-5xl md:text-6xl font-black leading-tight">We build digital twins to heal the physical world.</h2>
            <p className="text-[#9aa6ad] text-xl leading-relaxed">
              Traditional environmental monitoring is entirely reactive. We believe the future of planetary health requires predictive intelligence. By creating a hyper-accurate, 1:1 digital reflection of global cities, we empower governments to test interventions in the sandbox before deploying them in reality.
            </p>
            <p className="text-[#9aa6ad] text-xl leading-relaxed">
              Our models don't just alert; they optimize. Using generative AI loops, the system calculates the financial and environmental ROI of shutting down a factory versus rerouting heavy traffic.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { title: "200K+", sub: "Active Sensors", color: "from-[#00f2ff] to-blue-500" },
              { title: "34%", sub: "Avg. Reduction", color: "from-[#61ff97] to-emerald-600" },
              { title: "∞", sub: "Simulations", color: "from-[#c974ff] to-purple-600" },
              { title: "42", sub: "Partner Cities", color: "from-[#ffd1c6] to-red-400" },
            ].map((stat, i) => (
              <div key={i} className="aspect-square bg-[#111118] border border-white/5 rounded-3xl flex flex-col items-center justify-center p-6 hover:bg-[#1a1a24] transition-colors group">
                <div className={`text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br ${stat.color} mb-2 group-hover:scale-110 transition-transform`}>{stat.title}</div>
                <div className="text-[10px] md:text-xs font-bold text-white/40 uppercase tracking-widest text-center">{stat.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Closing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center border-t border-white/10 pt-32"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-10">Join the simulation.</h2>
          <button 
            onClick={() => onNavigate('dashboard')}
            className="bg-white text-black font-black px-12 py-6 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 text-lg uppercase tracking-wider shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            Launch Hub
          </button>
        </motion.div>

      </main>
    </div>
  );
};
