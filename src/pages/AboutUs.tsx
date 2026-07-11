import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Activity } from 'lucide-react';
import type { PageRoute } from '../App';
import { AnimatedButton } from '../components/AnimatedButton';

interface AboutUsProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onNavigate }) => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-ecotech-forestblack text-ecotech-cream font-sans selection:bg-ecotech-green selection:text-ecotech-cream overflow-x-hidden">
      
      {/* Parallax Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-screen grayscale"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-ecotech-forestblack/60 via-ecotech-forestblack/80 to-ecotech-forestblack"></div>
        
        {/* Animated Background Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-[600px] h-[600px] bg-ecotech-green/20 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-20 right-20 w-[800px] h-[800px] bg-ecotech-darkgreen/10 rounded-full blur-[150px]"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay"></div>
      </motion.div>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#07070a]/60 backdrop-blur-3xl border-b border-ecotech-darkborder px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-ecotech-beige hover:text-ecotech-cream transition-colors group outline-none cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold tracking-widest uppercase text-[10px] md:text-sm">Back to Hub</span>
          </button>
          <div className="text-ecotech-beige/40 text-xs font-bold uppercase tracking-widest hidden md:block">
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
          <div className="inline-block px-4 py-1.5 bg-ecotech-forestgray/30 border border-ecotech-darkborder rounded-full mb-8">
            <span className="text-ecotech-beige text-xs font-bold uppercase tracking-[0.3em]">The CarbonTwin Story</span>
          </div>
          <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-ecotech-cream via-ecotech-cream to-ecotech-beige/40 mb-10">
            Designing <br className="hidden md:block"/> Planetary <span className="text-ecotech-beige">Scale</span>
          </h1>
          <p className="text-xl md:text-3xl text-ecotech-beige/80 max-w-4xl mx-auto leading-relaxed font-light">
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
            className="md:col-span-8 rounded-[3rem] overflow-hidden relative border border-ecotech-darkborder group shadow-[0_0_50px_rgba(40,111,52,0.1)]"
          >
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" alt="Cityscape Network" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] grayscale opacity-80"/>
            <div className="absolute inset-0 bg-gradient-to-t from-ecotech-forestblack/90 via-ecotech-forestblack/20 to-transparent flex flex-col justify-end p-12">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.3 }}
                 className="inline-block px-3 py-1 bg-ecotech-green/20 text-ecotech-beige border border-ecotech-green/30 rounded-full text-xs font-bold uppercase tracking-widest mb-4 w-max"
               >
                 Core Infrastructure
               </motion.div>
               <h3 className="text-5xl font-black text-ecotech-cream drop-shadow-xl">Connecting Urban Grids</h3>
            </div>
            {/* Animated Glow Border */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-ecotech-green/30 rounded-[3rem] transition-colors duration-700 pointer-events-none"></div>
          </motion.div>

          <div className="md:col-span-4 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex-1 rounded-[3rem] overflow-hidden relative border border-ecotech-darkborder group shadow-[0_0_30px_rgba(40,111,52,0.05)]"
            >
              <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop" alt="Neural Network" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] grayscale opacity-80"/>
              <div className="absolute inset-0 bg-gradient-to-t from-ecotech-forestblack/80 via-transparent to-transparent flex flex-col justify-end p-8">
                 <h4 className="text-2xl font-bold text-ecotech-cream">Neural Processing</h4>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex-1 rounded-[3rem] overflow-hidden relative border border-ecotech-darkborder group bg-gradient-to-br from-ecotech-forestgray to-ecotech-forestblack flex items-center justify-center p-8 text-center shadow-[0_0_30px_rgba(255,255,255,0.03)]"
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(40,111,52,0.3)_360deg)]"
              />
              <div className="absolute inset-[2px] bg-ecotech-forestgray rounded-[3rem] z-10"></div>
              
              <div className="relative z-20">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Activity className="w-16 h-16 text-ecotech-green mx-auto mb-6 drop-shadow-[0_0_15px_rgba(40,111,52,0.5)]" />
                </motion.div>
                <div className="text-sm font-bold text-ecotech-beige/60 uppercase tracking-[0.2em] mb-2">Platform Engine</div>
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-ecotech-cream to-ecotech-beige/40">V3.0.4</div>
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
            <div className="w-20 h-1 bg-gradient-to-r from-ecotech-green to-transparent"></div>
            <h2 className="text-5xl md:text-6xl font-black leading-tight text-ecotech-cream">We build digital twins to heal the physical world.</h2>
            <p className="text-ecotech-beige/80 text-xl leading-relaxed">
              Traditional environmental monitoring is entirely reactive. We believe the future of planetary health requires predictive intelligence. By creating a hyper-accurate, 1:1 digital reflection of global cities, we empower governments to test interventions in the sandbox before deploying them in reality.
            </p>
            <p className="text-ecotech-beige/80 text-xl leading-relaxed">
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
              { title: "200K+", sub: "Active Sensors", color: "from-ecotech-cream to-ecotech-beige" },
              { title: "34%", sub: "Avg. Reduction", color: "from-ecotech-green to-ecotech-darkgreen" },
              { title: "∞", sub: "Simulations", color: "from-ecotech-beige to-ecotech-green" },
              { title: "42", sub: "Partner Cities", color: "from-ecotech-cream to-ecotech-green" },
            ].map((stat, i) => (
              <div key={i} className="aspect-square bg-ecotech-forestgray border border-ecotech-darkborder rounded-3xl flex flex-col items-center justify-center p-6 hover:bg-ecotech-forestblack transition-colors group">
                <div className={`text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br ${stat.color} mb-2 group-hover:scale-110 transition-transform`}>{stat.title}</div>
                <div className="text-[10px] md:text-xs font-bold text-ecotech-beige/40 uppercase tracking-widest text-center">{stat.sub}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Closing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center border-t border-ecotech-darkborder pt-32"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-10 text-ecotech-cream">Join the simulation.</h2>
          <div className="flex justify-center">
            <AnimatedButton 
              label="Launch Hub" 
              onClick={() => onNavigate('dashboard')} 
              color="#E4DEBE" 
            />
          </div>
        </motion.div>

      </main>
    </div>
  );
};
