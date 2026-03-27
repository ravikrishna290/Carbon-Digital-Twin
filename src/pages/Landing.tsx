import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe, 
  Terminal, 
  Bolt, 
  Settings, 
  Bell,
  ArrowRight
} from 'lucide-react';

interface LandingProps {
  onLaunch: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onLaunch }) => {
  return (
    <div className="bg-surface-main text-on-surface font-sans selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden min-h-screen">
      {/* TopAppBar */}
      <header className="bg-surface-main/40 backdrop-blur-3xl fixed top-0 w-full z-50 border-b border-white/10 shadow-none">
        <div className="flex justify-between items-center w-full px-8 py-4">
          <div className="text-2xl font-black tracking-tighter text-cyan-400 drop-shadow-[0_0_8px_rgba(0,242,255,0.4)]">
            CarbonTwin AI
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="font-sans tracking-tight uppercase text-xs font-bold text-cyan-400 border-b-2 border-cyan-400 pb-1" href="#">Simulations</a>
            <a className="font-sans tracking-tight uppercase text-xs font-bold text-slate-400 hover:text-white transition-colors" href="#">Analytics</a>
            <a className="font-sans tracking-tight uppercase text-xs font-bold text-slate-400 hover:text-white transition-colors" href="#">Network</a>
          </nav>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400">
              <Bell className="w-5 h-5 hover:text-white cursor-pointer transition-all" />
              <Settings className="w-5 h-5 hover:text-white cursor-pointer transition-all" />
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 hover:bg-white/5 transition-all cursor-pointer">
              <img 
                alt="User Profile" 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1587&auto=format&fit=crop" 
              />
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
          {/* Split Visual Background */}
          <div className="absolute inset-0 flex z-0">
            <div className="w-1/2 h-full relative group overflow-hidden">
              <motion.img 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[0.5] contrast-125" 
                src="https://images.unsplash.com/photo-1542362567-b054cc42695e?q=80&w=1740&auto=format&fit=crop" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-surface-main via-surface-main/40 to-transparent"></div>
              <div className="absolute inset-0 bg-red-900/10 mix-blend-multiply"></div>
            </div>
            <div className="w-1/2 h-full relative overflow-hidden">
              <motion.img 
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute inset-0 w-full h-full object-cover opacity-60" 
                src="https://images.unsplash.com/photo-1449156001935-d2863fb7261a?q=80&w=1740&auto=format&fit=crop" 
              />
              <div className="absolute inset-0 bg-gradient-to-l from-surface-main via-surface-main/40 to-transparent"></div>
              <div className="absolute inset-0 bg-cyan-900/10 mix-blend-overlay"></div>
            </div>
            {/* Center Divider Glow */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-cyan-400/30 shadow-[0_0_20px_rgba(0,242,255,0.5)] z-10"></div>
          </div>

          {/* Content */}
          <div className="relative z-20 text-center px-6 max-w-5xl mx-auto mt-[-5vh]">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-7xl md:text-9xl font-black tracking-tighter text-on-surface mb-6 drop-shadow-2xl"
            >
              CarbonTwin <span className="text-primary-container drop-shadow-[0_0_15px_rgba(0,242,255,0.5)]">AI</span>
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-on-surface-variant font-medium tracking-tight mb-12 max-w-2xl mx-auto"
            >
              Simulate. Predict. Optimize Urban Emissions with the world's most advanced digital twin platform.
            </motion.p>
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col md:flex-row gap-6 justify-center items-center"
            >
              <button 
                onClick={onLaunch}
                className="bg-primary-container text-on-primary font-bold px-10 py-5 rounded-full shadow-[0_0_20px_rgba(0,242,255,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 text-lg uppercase tracking-wider"
              >
                Launch Dashboard
              </button>
              <button className="border border-outline-variant text-on-surface font-semibold px-10 py-5 rounded-full hover:bg-surface-bright/20 active:scale-95 transition-all duration-300 text-lg uppercase tracking-wider backdrop-blur-md">
                View Network
              </button>
            </motion.div>
          </div>

          {/* Floating Metrics */}
          <div className="absolute bottom-12 left-0 right-0 px-12 flex justify-between items-end z-20 pointer-events-none">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-surface-variant/40 backdrop-blur-3xl p-6 rounded-lg border border-white/10 flex flex-col gap-1"
            >
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Active Nodes</span>
              <span className="text-4xl font-black">14,209</span>
            </motion.div>
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-surface-variant/40 backdrop-blur-3xl p-6 rounded-lg border border-white/10 flex flex-col gap-1 text-right"
            >
              <span className="text-[10px] text-tertiary-container font-bold uppercase tracking-widest">Current Load</span>
              <span className="text-4xl font-black font-headline">88.4<span className="text-lg ml-1 opacity-50">%</span></span>
            </motion.div>
          </div>
        </section>

        {/* Features Bento Section */}
        <section className="py-32 px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-bold mb-4 block">Core Intelligence</span>
              <h2 className="text-5xl font-bold tracking-tight text-on-surface leading-tight">Architecting the future of urban equilibrium.</h2>
            </div>
            <div className="text-on-surface-variant text-lg max-w-md">
              Leveraging neural networks to model thermodynamic cycles and transport patterns across hyper-local sensor grids.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 bg-surface-variant/20 backdrop-blur-3xl rounded-xl p-10 flex flex-col justify-between min-h-[400px] border border-white/5 hover:bg-surface-container-high transition-all">
              <div className="flex justify-between items-start">
                <div className="w-14 h-14 bg-cyan-400/10 rounded-lg flex items-center justify-center text-cyan-400">
                  <Terminal className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 border border-white/5 px-3 py-1 rounded-full">Real-time Simulation</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4">Hyper-fidelity Living Simulations</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed max-w-xl">
                  Our proprietary engine processes millions of data points per second to create a 1:1 digital reflection of city emissions, updating with sub-second latency.
                </p>
              </div>
            </div>

            <div className="md:col-span-4 bg-surface-variant/20 backdrop-blur-3xl rounded-xl p-8 flex flex-col gap-6 border border-white/5 hover:bg-surface-container-high transition-all">
              <div className="w-12 h-12 bg-secondary-fixed/10 rounded-lg flex items-center justify-center text-secondary-fixed">
                <Bolt className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">AI Optimization</h3>
              <p className="text-on-surface-variant leading-relaxed text-sm">
                Neural agents automatically suggest grid adjustments to reduce localized hot spots by up to 24%.
              </p>
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center gap-2 text-secondary-fixed font-bold text-[10px] tracking-widest uppercase">
                Active Sync <div className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-main py-20 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <div className="text-2xl font-black tracking-tighter text-cyan-400 mb-6">
              CarbonTwin AI
            </div>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              Pioneering the next generation of urban environmental simulation and automated carbon reduction strategies.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <span className="text-xs font-bold text-on-surface uppercase tracking-widest mb-6 block">Platform</span>
              <ul className="flex flex-col gap-4 text-on-surface-variant text-sm">
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Simulations</a></li>
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Analytics</a></li>
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Integration</a></li>
              </ul>
            </div>
            <div>
              <span className="text-xs font-bold text-on-surface uppercase tracking-widest mb-6 block">Company</span>
              <ul className="flex flex-col gap-4 text-on-surface-variant text-sm">
                <li><a className="hover:text-cyan-400 transition-colors" href="#">About Us</a></li>
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <span className="text-xs font-bold text-on-surface uppercase tracking-widest mb-6 block">Status</span>
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
                <div className="w-2 h-2 rounded-full bg-secondary-fixed shadow-[0_0_8px_#61ff97]"></div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-tighter">V3.0.4 Online</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-on-surface-variant text-[10px] uppercase font-bold tracking-widest">
          <p>© 2024 CarbonTwin AI. All rights reserved.</p>
          <div className="flex gap-8">
            <a className="hover:text-white" href="#">Privacy Policy</a>
            <a className="hover:text-white" href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
