import React from 'react';

import { 
  Settings, 
  Bell,
  Camera,
  Bolt,
  CloudLightning,
  Terminal,
  ArrowRight
} from 'lucide-react';

import type { PageRoute } from '../App';

interface LandingProps {
  onNavigate: (page: PageRoute) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#131313] text-[#e5e2e1] font-sans selection:bg-[#00f2ff] selection:text-[#002022] overflow-x-hidden min-h-screen">
      {/* TopAppBar */}
      <header className="bg-[#131313]/60 backdrop-blur-3xl fixed w-full top-0 z-50 border-b border-white/10 shadow-none">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-black tracking-tighter text-cyan-400 drop-shadow-[0_0_8px_rgba(0,242,255,0.4)]">
            CarbonTwin AI
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a onClick={() => onNavigate('about')} className="font-['Inter'] tracking-tight uppercase text-xs font-bold text-slate-400 hover:text-white border-b-2 border-transparent hover:border-cyan-400 pb-1 cursor-pointer active:scale-95 transition-all duration-200">About Us</a>
            <a onClick={() => onNavigate('how-it-works')} className="font-['Inter'] tracking-tight uppercase text-xs font-bold text-slate-400 hover:text-white border-b-2 border-transparent hover:border-cyan-400 pb-1 cursor-pointer active:scale-95 transition-all duration-200">How it Works</a>
            <a onClick={() => onNavigate('partners')} className="font-['Inter'] tracking-tight uppercase text-xs font-bold text-slate-400 hover:text-white border-b-2 border-transparent hover:border-cyan-400 pb-1 cursor-pointer active:scale-95 transition-all duration-200">Partners</a>
          </nav>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400">
              <Bell className="w-5 h-5 hover:text-white cursor-pointer transition-all duration-300" />
              <Settings className="w-5 h-5 hover:text-white cursor-pointer transition-all duration-300" />
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 hover:bg-white/5 transition-all duration-300 cursor-pointer">
              <img 
                alt="User Profile" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5Z9b2RT8LOLv5BjDVFoRHnqLr4xjU0LjCjDFUT9W4SpdJA7MHOV1N48wJ3W8yQIBfXd60zhBJhPULCc7uTCHeggvHPL4bIORN_iFesXjyftVjQcF1lt0WPmiZNo1e01cqyY2GjtDB6oouwdaCEZfirkaj7DtUAmFXzrFFQRg4EAKGWuLbASkZ8X3A20byqb8zrcvDQZNpf2AnjPI1CJz7NYfr_bBxWBYzE-8SfnVkYZRhVdX0LDO4raZRSM13Rb8IiKQLENHH_Y2c" 
              />
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex flex-col items-center justify-center overflow-hidden">
          {/* Split Visual Background */}
          <div className="absolute inset-0 flex z-0">
            <div className="w-1/2 h-full relative group">
              <img 
                className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[0.5] contrast-125" 
                alt="Urban Setup" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPlxRKbMBUgwcosmItGKKKyqcpv4p48jPYV83ssZxMGOkcOnB2WuxJdGTKdNp9o7anEOWnJODXo_-QWKJHE6GTAq1IVx5accBdCNKYp7BHRXrh8ETbkfoBlTfOuk9MNl2EKAxW6gSWA8kd2Y9T2UIJGa-mMLOpjqsIJSrnc1xvmkyYqRNDvc52pYYJCRoAFSKGtjDVXLmtU9HjsiNTeRWeWscq6To7dAxYydJ0ZT8r0yV8790KM2ByhXFu5nVvPyvU6ZZEoQ5JkK6d" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/40 to-transparent"></div>
              <div className="absolute inset-0 bg-red-900/10 mix-blend-multiply"></div>
            </div>
            <div className="w-1/2 h-full relative">
              <img 
                className="absolute inset-0 w-full h-full object-cover opacity-60" 
                alt="Sustainable Setup" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbsNBw12GkQCtBVKbJ4GGKCPeNpbV0VBKSa6_ccUZxu_E2Z7FBhGjLrduxKrqjq3OLgYlWsCwxMAPGxd2UhxrbDzX64p4OsJqLaqTVejeECL75iCKwJhGzVw_O_kPioM7XjZbjfeO6Bo0FZLq0y0faucEwoRqavLzEc2NiiEb-2a5BQilaz2_saVIhev3gWUK424Tye6bZTm_p-d3nSESFhHW3ot53daA26-0O6yfhmZ58IXom9fPgMIbX8ek8fLjr4jIeJAVkJH68" 
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#131313] via-[#131313]/40 to-transparent"></div>
              <div className="absolute inset-0 bg-cyan-900/10 mix-blend-overlay"></div>
            </div>
            {/* Center Divider Glow */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-cyan-400/30 shadow-[0_0_20px_rgba(0,242,255,0.5)] z-10"></div>
          </div>

          {/* Content */}
          <div className="relative z-20 text-center px-6 max-w-5xl mx-auto mt-[-10vh]">
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-[#e5e2e1] mb-6 drop-shadow-2xl">
              CarbonTwin <span className="text-[#00f2ff] drop-shadow-[0_0_15px_rgba(0,242,255,0.5)]">AI</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#b9cacb] font-medium tracking-tight mb-12 max-w-2xl mx-auto">
              Simulate. Predict. Optimize Urban Emissions with the world's most advanced digital twin platform.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => onNavigate('dashboard')}
                className="bg-[#00f2ff] text-[#00363a] font-bold px-10 py-5 rounded-full glow-primary hover:scale-105 active:scale-95 transition-all duration-300 text-lg uppercase tracking-wider"
              >
                Launch Dashboard
              </button>
              <button className="border border-[#3a494b] text-[#e5e2e1] font-semibold px-10 py-5 rounded-full hover:bg-white/5 active:scale-95 transition-all duration-300 text-lg uppercase tracking-wider backdrop-blur-md">
                View Network
              </button>
            </div>
          </div>

          {/* Floating Metrics */}
          <div className="absolute bottom-12 left-0 right-0 px-12 flex justify-between items-end z-20 pointer-events-none max-w-7xl mx-auto w-full">
            <div className="glass-panel p-6 rounded-lg flex flex-col gap-1">
              <span className="text-xs text-cyan-400 font-bold uppercase tracking-widest">Active Nodes</span>
              <span className="text-4xl font-black font-['Inter']">14,209</span>
            </div>
            <div className="glass-panel p-6 rounded-lg flex flex-col gap-1 text-right">
              <span className="text-xs text-[#ffd1c6] font-bold uppercase tracking-widest">Current Load</span>
              <span className="text-4xl font-black font-['Inter']">88.4<span className="text-lg ml-1 opacity-50">%</span></span>
            </div>
          </div>
        </section>

        {/* Features Bento Section */}
        <section className="py-32 px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-sm uppercase tracking-[0.3em] text-cyan-400 font-bold mb-4 block">Core Intelligence</span>
              <h2 className="text-5xl font-bold tracking-tight text-[#e5e2e1] leading-tight">Architecting the future of urban equilibrium.</h2>
            </div>
            <div className="text-[#b9cacb] text-lg max-w-md">
              Leveraging neural networks to model thermodynamic cycles and transport patterns across hyper-local sensor grids.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Card */}
            <div className="md:col-span-8 glass-panel rounded-xl p-10 flex flex-col justify-between min-h-[400px] group hover:bg-[#2a2a2a] transition-all duration-500">
              <div className="flex justify-between items-start">
                <div className="w-14 h-14 bg-cyan-400/10 rounded-lg flex items-center justify-center text-cyan-400">
                  <Camera className="w-8 h-8" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500 border border-white/5 px-3 py-1 rounded-full">Real-time Simulation</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-4 text-white">Hyper-fidelity Living Simulations</h3>
                <p className="text-[#b9cacb] text-lg leading-relaxed max-w-xl">
                  Our proprietary engine processes millions of data points per second to create a 1:1 digital reflection of city emissions, updating with sub-second latency.
                </p>
              </div>
            </div>

            {/* Small Card 1 */}
            <div className="md:col-span-4 glass-panel rounded-xl p-8 flex flex-col gap-6 hover:bg-[#2a2a2a] transition-all duration-500">
              <div className="w-12 h-12 bg-[#61ff97]/10 rounded-lg flex items-center justify-center text-[#61ff97]">
                <Bolt className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">AI Optimization</h3>
              <p className="text-[#b9cacb] leading-relaxed">
                Neural agents automatically suggest grid adjustments to reduce localized hot spots by up to 24%.
              </p>
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center gap-2 text-[#61ff97] font-bold text-sm tracking-widest uppercase">
                Active Sync <div className="w-2 h-2 rounded-full bg-[#61ff97] animate-pulse"></div>
              </div>
            </div>

            {/* Small Card 2 */}
            <div className="md:col-span-4 glass-panel rounded-xl p-8 flex flex-col gap-6 hover:bg-[#2a2a2a] transition-all duration-500">
              <div className="w-12 h-12 bg-[#ffd1c6]/10 rounded-lg flex items-center justify-center text-[#ffd1c6]">
                <CloudLightning className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">CO₂ Visualization</h3>
              <p className="text-[#b9cacb] leading-relaxed">
                Volumetric heatmaps provide a 3D understanding of atmospheric gas concentrations across every urban sector.
              </p>
            </div>

            {/* Medium Card */}
            <div className="md:col-span-8 glass-panel rounded-xl p-10 flex flex-col md:flex-row gap-10 items-center hover:bg-[#2a2a2a] transition-all duration-500 overflow-hidden">
              <div className="flex-1">
                <div className="w-14 h-14 bg-[#00f2ff]/10 rounded-lg flex items-center justify-center text-[#00f2ff] mb-6">
                  <Terminal className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-white">Smart Decision Support</h3>
                <p className="text-[#b9cacb] text-lg leading-relaxed">
                  Executive-level reports generated via generative AI, synthesizing complex sensor logs into actionable policy recommendations.
                </p>
              </div>
              <div className="w-full md:w-1/3 bg-[#353534] rounded-lg p-4 border border-white/5 font-mono text-[10px] text-cyan-400 opacity-60">
                <div className="mb-2">SYSTEM_LOG_v3.0.4</div>
                <div className="text-slate-400 mb-1">&gt; analyze_grid_sector_9</div>
                <div className="mb-1">&gt; running_heuristics...</div>
                <div className="mb-1 text-[#61ff97]">&gt; optimization_path_found</div>
                <div className="text-cyan-200 animate-pulse">_</div>
              </div>
            </div>
          </div>
        </section>

        {/* Heatmap Preview Section */}
        <section className="py-20 px-8 bg-[#1c1b1b]">
          <div className="max-w-7xl mx-auto rounded-xl overflow-hidden relative border border-white/5 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313] to-transparent z-10"></div>
            {/* Dashboard Mockup Header */}
            <div className="absolute top-0 left-0 right-0 h-16 glass-panel z-20 flex items-center justify-between px-8">
              <div className="flex items-center gap-4">
                <span className="w-3 h-3 rounded-full bg-[#ffb4ab]"></span>
                <span className="text-sm font-bold uppercase tracking-widest text-[#e5e2e1]">Live Heatmap: District 01</span>
              </div>
              <div className="flex gap-2">
                <div className="px-4 py-1 rounded bg-[#201f1f] text-xs border border-white/10 uppercase font-bold text-white">Zoom: 14x</div>
                <div className="px-4 py-1 rounded bg-[#201f1f] text-xs border border-white/10 uppercase font-bold text-white">Layer: Emissions</div>
              </div>
            </div>
            <img 
              className="w-full h-[600px] object-cover scale-105" 
              alt="Visualization" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuASnPV_dw9PiL4uHHgpqmM0aaDCaVNzIu4ngbgopbHMBvFQdyDGXjzgt2kZrpArEmoIJ3qSGr_hcJ-mr9b6NZ3E1cVA0Rn3SxHv3IcronwUK-X1GSt1GiBUbB_k-gr3TGAMsjibCpvPdJT4VHJUwaaTwWOeX-6sEXO8J2KCnHANnLY2cmVTnT3JrSsDPQp4rouaLvDcA49AKCdz0BDdiH7gJrmjH2Q-ZJ0GV2P2lj2nPsDfEV4TNKV9kqHOuLRZU0yIwof1URk71jg7" 
            />
            <div className="absolute bottom-16 left-12 z-20 max-w-md">
              <h3 className="text-4xl font-black mb-4 text-white">Real-Time Spectral Analysis</h3>
              <p className="text-[#b9cacb] text-lg">
                Navigate the urban landscape through a high-fidelity lens. Understand the pulse of your city's carbon footprint in breathtaking detail.
              </p>
              <button 
                onClick={() => onNavigate('dashboard')}
                className="mt-8 flex items-center gap-3 text-cyan-400 font-bold uppercase tracking-[0.2em] group outline-none"
              >
                Enter Live View 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#131313] py-20 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <div className="text-2xl font-black tracking-tighter text-cyan-400 mb-6">
              CarbonTwin AI
            </div>
            <p className="text-[#b9cacb] leading-relaxed">
              Pioneering the next generation of urban environmental simulation and automated carbon reduction strategies.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <span className="text-xs font-bold text-[#e5e2e1] uppercase tracking-widest mb-6 block">Platform</span>
              <ul className="flex flex-col gap-4 text-[#b9cacb]">
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Simulations</a></li>
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Analytics</a></li>
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Integration</a></li>
              </ul>
            </div>
            <div>
              <span className="text-xs font-bold text-[#e5e2e1] uppercase tracking-widest mb-6 block">Company</span>
              <ul className="flex flex-col gap-4 text-[#b9cacb]">
                <li><a className="hover:text-cyan-400 transition-colors" href="#">About Us</a></li>
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Sustainability</a></li>
                <li><a className="hover:text-cyan-400 transition-colors" href="#">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <span className="text-xs font-bold text-[#e5e2e1] uppercase tracking-widest mb-6 block">Status</span>
              <div className="flex items-center gap-3 bg-[#201f1f] p-4 rounded-lg border border-white/5">
                <div className="w-3 h-3 rounded-full bg-[#61ff97] shadow-[0_0_8px_#61ff97]"></div>
                <span className="font-mono text-sm font-bold uppercase tracking-tighter text-white">V3.0.4 Online</span>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[#b9cacb] text-sm">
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
