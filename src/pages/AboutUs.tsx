import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Globe2, Leaf, Shield, Users } from 'lucide-react';
import type { PageRoute } from '../App';

interface AboutUsProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-sans selection:bg-[#00f2ff] selection:text-[#002022] overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
          alt="Earth from space" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#131313]/50 via-[#131313]/80 to-[#131313]"></div>
        <div className="absolute inset-0 bg-[#00f2ff]/5 mix-blend-overlay"></div>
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

      {/* Main Content */}
      <main className="relative z-10 pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6">
            Pioneering <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] to-[#61ff97]">Urban Equilibrium</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#b9cacb] max-w-3xl mx-auto leading-relaxed">
            CarbonTwin AI was forged by climate scientists and neural architects to eliminate the gap between environmental monitoring and actionable policy.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-32">
          {[
            { label: "Active Nodes", value: "200K+", icon: <Globe2 className="w-6 h-6 text-[#00f2ff]" /> },
            { label: "Data Points / Sec", value: "14.2M", icon: <Shield className="w-6 h-6 text-[#61ff97]" /> },
            { label: "Carbon Offset", value: "34%", icon: <Leaf className="w-6 h-6 text-[#61ff97]" /> },
            { label: "City Partners", value: "42", icon: <Users className="w-6 h-6 text-[#ffd1c6]" /> },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center text-center gap-4 hover:bg-white/5 border border-white/5 hover:border-cyan-400/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-black/40 border border-white/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-black font-['Inter']">{stat.value}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#b9cacb] font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">We build digital twins to heal the physical world.</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-transparent"></div>
            <p className="text-[#b9cacb] text-lg leading-relaxed">
              Traditional environmental monitoring is entirely reactive. We believe the future of planetary health requires predictive intelligence. By creating a hyper-accurate, 1:1 digital reflection of global cities, we empower governments to test interventions in the sandbox before deploying them in reality.
            </p>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => onNavigate('dashboard')}
                className="bg-[#00f2ff] text-[#002022] font-black glow-primary px-8 py-4 rounded-full hover:scale-105 transition-all uppercase tracking-widest text-sm"
              >
                Access The Platform
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-cyan-400/20 blur-[100px] rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=2560&auto=format&fit=crop" 
              alt="Team mission" 
              className="rounded-3xl relative z-10 border border-white/10 shadow-2xl object-cover h-[500px] w-full"
            />
            {/* Overlay Glass Card */}
            <div className="absolute -bottom-8 -left-8 bg-[#131313]/80 backdrop-blur-2xl p-6 rounded-2xl border border-white/10 z-20 shadow-[-10px_20px_30px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-4">
                 <Shield className="w-10 h-10 text-[#61ff97]" />
                 <div>
                   <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold mb-1">Audit Complete</div>
                   <div className="font-bold text-lg text-white leading-none">Trust Framework</div>
                   <div className="text-sm text-[#b9cacb] mt-1">Verified AI Sandbox</div>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};
