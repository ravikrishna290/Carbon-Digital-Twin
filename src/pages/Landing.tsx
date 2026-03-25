import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Leaf, ShieldAlert } from 'lucide-react';

interface LandingProps {
  onLaunch: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onLaunch }) => {
  return (
    <div className="relative w-full h-screen overflow-hidden flex bg-dark-main">
      {/* Polluted Side (Left) */}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="w-1/2 h-full bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900/40 relative flex items-center justify-center border-r border-orange-500/20"
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500 via-transparent to-transparent"></div>
        <div className="text-center z-10 px-8">
          <ShieldAlert className="w-16 h-16 text-orange-500 mx-auto mb-6 opacity-60" />
          <h2 className="text-4xl font-bold text-gray-400 tracking-wider">Current Reality</h2>
          <p className="text-gray-500 mt-4 max-w-sm mx-auto">High emissions, traffic congestion, and unchecked carbon footprint.</p>
        </div>
      </motion.div>

      {/* Green Side (Right) */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="w-1/2 h-full bg-gradient-to-bl from-green-900/20 via-teal-900/20 to-dark-main relative flex items-center justify-center"
      >
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-500 via-transparent to-transparent"></div>
        <div className="text-center z-10 px-8">
          <Leaf className="w-16 h-16 text-[#39ff14] mx-auto mb-6 opacity-60" />
          <h2 className="text-4xl font-bold text-gray-400 tracking-wider">Optimized Future</h2>
          <p className="text-gray-500 mt-4 max-w-sm mx-auto">AI-driven actionable insights for a zero-carbon urban landscape.</p>
        </div>
      </motion.div>

      {/* Center Overlay CTA */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
      >
        <div className="bg-[#13141c]/90 backdrop-blur-xl p-12 rounded-3xl border border-[#1f2937] shadow-[0_0_50px_rgba(0,243,255,0.1)] text-center pointer-events-auto">
          <Activity className="w-20 h-20 text-[#00f3ff] mx-auto mb-6 animate-pulse" />
          <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#39ff14] mb-4 tracking-tighter">
            CarbonTwin AI
          </h1>
          <p className="text-gray-400 text-lg mb-8 tracking-wide font-light">Autonomous Urban CO₂ Intelligence System</p>
          <button 
            onClick={onLaunch}
            className="group relative px-8 py-4 bg-[#00f3ff]/10 text-[#00f3ff] font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all hover:bg-[#00f3ff]/20 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,243,255,0.3)] border border-[#00f3ff]/50"
          >
            <span className="relative z-10 flex items-center gap-3">
              Launch Dashboard
              <div className="w-2 h-2 rounded-full bg-[#00f3ff] group-hover:animate-ping"></div>
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
