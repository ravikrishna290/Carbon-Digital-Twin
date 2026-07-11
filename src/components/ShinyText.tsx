import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
  disabled?: boolean;
  speed?: number;
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  className = '',
  disabled = false,
  speed = 5,
}) => {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`inline-block ${disabled ? '' : 'animate-shine bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-300 to-white'} ${className}`}
      style={{
        animationDuration,
        animationIterationCount: 'infinite',
        animationTimingFunction: 'linear',
      }}
    >
      {text}
    </span>
  );
};
