import React from 'react';
import styled from 'styled-components';

interface AnimatedButtonProps {
  label: string;
  onClick: () => void;
  color?: string; // default: greenyellow (neon green)
}

const StyledWrapper = styled.div<{ $color: string }>`
  .animated-button {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 12px 50px;
    border: 3px solid transparent;
    font-size: 13px;
    background-color: transparent;
    border-radius: 100px;
    font-weight: 700;
    color: ${({ $color }) => $color};
    box-shadow: 0 0 0 2px ${({ $color }) => $color};
    cursor: pointer;
    overflow: hidden;
    transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
    letter-spacing: 0.04em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .animated-button svg {
    position: absolute;
    width: 18px;
    fill: ${({ $color }) => $color};
    z-index: 9;
    transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .animated-button .arr-1 { right: 20px; }
  .animated-button .arr-2 { left: -25%; }

  .animated-button .circle {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    background-color: ${({ $color }) => $color};
    border-radius: 50%;
    opacity: 0;
    transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .animated-button .text {
    position: relative;
    z-index: 1;
    transform: translateX(-10px);
    transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .animated-button:hover {
    box-shadow: 0 0 0 12px transparent;
    color: #0a0a0f;
    border-radius: 12px;
  }

  .animated-button:hover .arr-1 { right: -25%; }
  .animated-button:hover .arr-2 { left: 20px; }
  .animated-button:hover .text { transform: translateX(10px); }
  .animated-button:hover svg { fill: #0a0a0f; }
  .animated-button:active {
    scale: 0.95;
    box-shadow: 0 0 0 4px ${({ $color }) => $color};
  }
  .animated-button:hover .circle {
    width: 260px;
    height: 260px;
    opacity: 1;
  }
`;

const ArrowSvg = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
  </svg>
);

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  label,
  onClick,
  color = '#39ff14',
}) => {
  return (
    <StyledWrapper $color={color}>
      <button className="animated-button" onClick={onClick}>
        <ArrowSvg className="arr-2" />
        <span className="text">{label}</span>
        <span className="circle" />
        <ArrowSvg className="arr-1" />
      </button>
    </StyledWrapper>
  );
};
