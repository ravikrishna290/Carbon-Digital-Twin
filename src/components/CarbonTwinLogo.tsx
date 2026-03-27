import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CarbonTwinLogo: React.FC<LogoProps> = ({ className = "", size = "md" }) => {
  const sizes = {
    sm: "h-6",
    md: "h-10",
    lg: "h-16"
  };

  return (
    <div className={`flex items-center gap-3 cursor-pointer group ${className} ${sizes[size]}`}>
      <div className="relative h-full aspect-square">
        {/* Outer Hexagon Carbon Ring */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_8px_rgba(0,243,255,0.4)]">
          <path 
            d="M50 5 L89 27.5 L89 72.5 L50 95 L11 72.5 L11 27.5 Z" 
            fill="none" 
            stroke="url(#logo-grad)" 
            strokeWidth="4"
            className="group-hover:stroke-[#39ff14] transition-colors duration-500"
          />
          <defs>
            <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f3ff" />
              <stop offset="100%" stopColor="#39ff14" />
            </linearGradient>
          </defs>
          
          {/* Inner Electron/CO2 Dot */}
          <circle 
            cx="50" cy="50" r="8" 
            fill="#00f3ff" 
            className="animate-pulse"
          />
          
          {/* Green Leaf Arc */}
          <path 
            d="M30 70 Q50 90 70 70" 
            fill="none" 
            stroke="#39ff14" 
            strokeWidth="3" 
            strokeLinecap="round"
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          />
        </svg>
      </div>
      
      <div className="flex flex-col leading-none">
        <span className="text-xl font-black tracking-tighter text-white">
          CARBON<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#39ff14]">TWIN</span>
        </span>
        <span className="text-[8px] font-bold tracking-[0.2em] text-gray-500 uppercase">Urban Intelligence</span>
      </div>
    </div>
  );
};
