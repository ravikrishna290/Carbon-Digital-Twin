import React, { useId } from 'react';
import styled from 'styled-components';
import { Phone, Globe, ExternalLink } from 'lucide-react';

interface LuminousCardProps {
  name: string;
  cat: string;
  val: string;
  phone: string;
  link: string;
  onDeploy?: () => void;
}

const StyledWrapper = styled.div`
  width: 100%;
  height: 100%;

  .luminous-card-container {
    box-sizing: border-box;
    --sz: 14px;
    font-size: var(--sz);
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
  }

  .luminous-card-container * { box-sizing: border-box; }

  .luminous-toggle-input { display: none; }

  /* ===== CARD ===== */
  .luminous-card {
    position: relative;
    background: radial-gradient(circle at 50% 0%, #2e2e2e 0%, #141414 64%);
    box-shadow:
      inset 0 1.01rem 0.2rem -1rem #fff0,
      inset 0 -1.01rem 0.2rem -1rem #0000,
      0 -1.02rem 0.2rem -1rem #fff0,
      0 1rem 0.2rem -1rem #0000,
      0 0 0 1px #fff2,
      0 4px 14px 0 #0007,
      0 0 0 1px #2d3342;
    width: 100%;
    height: 340px;
    border-radius: 1.6rem;
    color: #fff;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    transition: all 0.4s ease-in-out, translate 0.4s ease-out;
    cursor: pointer;
    overflow: hidden;
  }

  .luminous-card::before {
    content: "";
    display: block;
    --offset: 1rem;
    width: calc(100% + 2 * var(--offset));
    height: calc(100% + 2 * var(--offset));
    position: absolute;
    left: calc(-1 * var(--offset));
    right: calc(-1 * var(--offset));
    top: calc(-1 * var(--offset));
    bottom: calc(-1 * var(--offset));
    margin: auto;
    box-shadow: inset 0 0 0px 0.06rem #fff2;
    border-radius: 2.4rem;
    --ax: 4rem;
    clip-path: polygon(
      var(--ax) 0, 0 0, 0 var(--ax),
      var(--ax) var(--ax),
      var(--ax) calc(100% - var(--ax)),
      0 calc(100% - var(--ax)),
      0 100%, var(--ax) 100%,
      var(--ax) calc(100% - var(--ax)),
      calc(100% - var(--ax)) calc(100% - var(--ax)),
      calc(100% - var(--ax)) 100%,
      100% 100%, 100% calc(100% - var(--ax)),
      calc(100% - var(--ax)) calc(100% - var(--ax)),
      calc(100% - var(--ax)) var(--ax),
      100% var(--ax), 100% 0,
      calc(100% - var(--ax)) 0,
      calc(100% - var(--ax)) var(--ax),
      var(--ax) var(--ax)
    );
    transition: all 0.4s ease-in-out;
  }

  .luminous-card:hover { translate: 0 -0.2rem; }
  .luminous-card:hover::before {
    --offset: 0.5rem; --ax: 8rem;
    border-radius: 2.2rem;
    box-shadow: inset 0 0 0 0.08rem #fff1;
  }

  /* ===== LIGHT LAYER ===== */
  .luminous-light-layer {
    position: absolute;
    left: 0; top: 0;
    height: 100%; width: 100%;
    transform-style: preserve-3d;
    perspective: 400px;
    pointer-events: none;
  }

  .luminous-slit {
    position: absolute;
    left: 0; right: 0; top: 0; bottom: 0;
    margin: auto;
    width: 64%; height: 1.2rem;
    transform: rotateX(-76deg);
    background: #121212;
    box-shadow: 0 0 4px 0 #fff0;
    transition: all 0.4s ease-in-out;
  }

  .luminous-lumen {
    position: absolute;
    left: 0; right: 0; top: 0; bottom: 0;
    margin: auto;
    width: 100%; height: 100%;
    pointer-events: none;
    perspective: 400px;
    opacity: 0;
    transition: opacity 0.4s ease-in-out;
  }

  .luminous-lumen .min {
    width: 70%; height: 3rem;
    background: linear-gradient(#fff0, #00f3ffbb);
    position: absolute;
    left: 0; right: 0; top: 0; bottom: 2.5rem;
    margin: auto;
    transform: rotateX(-42deg);
    opacity: 0.4;
  }
  .luminous-lumen .mid {
    width: 74%; height: 13rem;
    background: linear-gradient(#fff0, #00f3ff88);
    position: absolute;
    left: 0; right: 0; top: 0; bottom: 10em;
    margin: auto;
    transform: rotateX(-42deg);
    filter: blur(1rem);
    opacity: 0.8;
    border-radius: 100% 100% 0 0;
  }
  .luminous-lumen .hi {
    width: 50%; height: 13rem;
    background: linear-gradient(#fff0, #00f3ff55);
    position: absolute;
    left: 0; right: 0; top: 0; bottom: 12em;
    margin: auto;
    transform: rotateX(22deg);
    filter: blur(1rem);
    opacity: 0.6;
    border-radius: 100% 100% 0 0;
  }

  .luminous-darken {
    position: absolute;
    left: 0; right: 0; top: 0; bottom: 0;
    margin: auto;
    width: 100%; height: 100%;
    pointer-events: none;
    perspective: 400px;
    transition: opacity 0.4s ease-in-out;
    opacity: 0.5;
  }
  .luminous-darken > * { transition: opacity 0.4s ease-in-out; }
  .luminous-darken .sl {
    width: 64%; height: 10rem;
    background: linear-gradient(#000, #0000);
    position: absolute;
    left: 0; right: 0; top: 9.6em; bottom: 0;
    margin: auto; filter: blur(0.2rem); opacity: 0.1;
    border-radius: 0 0 100% 100%;
    transform: rotateX(-22deg);
  }
  .luminous-darken .ll {
    width: 62%; height: 10rem;
    background: linear-gradient(#000a, #0000);
    position: absolute;
    left: 0; right: 0; top: 11em; bottom: 0;
    margin: auto; filter: blur(0.8rem); opacity: 0.4;
    border-radius: 0 0 100% 100%;
    transform: rotateX(22deg);
  }
  .luminous-darken .slt {
    width: 0.5rem; height: 4rem;
    background: linear-gradient(#0005, #0000);
    position: absolute;
    left: 0; right: 11.5rem; top: 3.9em; bottom: 0;
    margin: auto; opacity: 0.6;
    border-radius: 0 0 100% 100%;
    transform: skewY(42deg);
  }
  .luminous-darken .srt {
    width: 0.5rem; height: 4rem;
    background: linear-gradient(#0005, #0000);
    position: absolute;
    right: 0; left: 11.5rem; top: 3.9em; bottom: 0;
    margin: auto; opacity: 0.6;
    border-radius: 0 0 100% 100%;
    transform: skewY(-42deg);
  }

  /* ===== CENTER NAME (above the light, absolutely placed) ===== */
  .luminous-center-name {
    position: absolute;
    top: 0; left: 0; right: 0;
    bottom: 11rem; /* sits above the bottom content area */
    margin: auto;
    height: fit-content;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    z-index: 2;
    padding: 0 1.2rem;
    pointer-events: none;

    /* HIDDEN by default */
    opacity: 0;
    transform: translateY(10px) scale(0.94);
    filter: blur(6px);
    transition:
      opacity 0.5s ease-in-out 0.08s,
      transform 0.5s ease-in-out 0.08s,
      filter 0.5s ease-in-out 0.08s;
  }

  .luminous-center-name .the-name {
    font-size: 1.05rem;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    line-height: 1.25;
    color: #00f3ff;
    text-shadow: none;
    transition: text-shadow 0.5s ease-in-out 0.08s;
  }

  .luminous-center-name .the-val {
    font-size: 0.6rem;
    color: #39ff14;
    font-weight: 700;
    margin-top: 0.35rem;
    opacity: 0.9;
  }

  /* ===== BOTTOM CONTENT ===== */
  .luminous-content {
    position: relative;
    z-index: 3;
  }

  /* ===== TOGGLE SWITCH (exact template) ===== */
  .luminous-toggle {
    position: absolute;
    right: 0; bottom: 0;
    height: 2rem; width: 4.8rem;
    border-radius: 0.6rem;
    background: #000;
    box-shadow:
      inset 0 -8px 8px 0.3rem #0004,
      inset 0 0 1px 0.3rem #ddd,
      inset 0 -2px 1px 0.3rem #fff,
      inset 0 1px 2px 0.3rem #0006,
      inset 0 0 1px 0.8rem #aaa;
    cursor: pointer;
    transition: all 0.4s ease-in-out;
  }

  .luminous-toggle::before {
    content: "";
    display: block;
    position: absolute;
    left: 0; right: 0; top: 0; bottom: 0;
    margin: auto;
    width: 3.4rem; height: 0.68rem;
    border-radius: 0.2rem;
    background: #000;
    transition: all 0.4s ease-in-out;
  }

  .luminous-handle {
    position: absolute;
    top: 0; bottom: 0.04rem;
    margin: auto;
    left: 0.68rem;
    width: 40%; height: 30%;
    background: #aaa;
    border-radius: 0.2rem;
    box-shadow:
      inset 0 1px 4px 0 #fff,
      inset 0 -1px 1px 0 #000a,
      0 0 1px 1px #0003,
      1px 3px 6px 1px #000a;
    transition: all 0.4s ease-in-out;
    pointer-events: none;
  }

  .luminous-toggle-label {
    pointer-events: none;
    text-align: center;
    position: absolute;
    left: 0; right: 0; margin: auto;
    bottom: calc(100% + 0.4rem);
    font-size: 0.55rem;
    font-weight: 300;
    color: #888;
    opacity: 0;
    white-space: nowrap;
    transition: opacity 0.4s ease-in-out;
  }

  .luminous-toggle:hover .luminous-toggle-label { opacity: 1; }

  .luminous-toggle:hover .luminous-handle {
    transform: translateX(0.2rem);
  }

  /* ===== DEPLOY BUTTON ===== */
  .deploy-btn {
    border-radius: 0.6rem;
    border: 1px solid #00f3ff22;
    background: #00f3ff08;
    color: #00f3ff88;
    font-size: 0.58rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    cursor: pointer;
    transition: all 0.3s ease-in-out;
    padding: 0.5rem 0;
    width: calc(100% - 5.6rem);
  }
  .deploy-btn:hover {
    background: #00f3ff;
    color: #001a1a;
    border-color: #00f3ff;
    box-shadow: 0 0 14px #00f3ff55;
    transform: scale(1.02);
  }

  /* ===== CHECKED — LIGHT ON ===== */
  .luminous-toggle-input:checked ~ .luminous-card {
    box-shadow:
      inset 0 1.01rem 0.1rem -1rem #00f3ffaa,
      inset 0 -4rem 3rem -3rem #000a,
      0 -1.02rem 0.2rem -1rem #00f3ff99,
      0 1rem 0.2rem -1rem #000,
      0 0 0 1px #00f3ff44,
      0 6px 28px 0 #00f3ff22,
      0 0 0 1px #2d3342;
  }

  .luminous-toggle-input:checked ~ .luminous-card .luminous-slit {
    background: #00f3ff;
    box-shadow: 0 0 8px 2px #00f3ffcc;
  }

  .luminous-toggle-input:checked ~ .luminous-card .luminous-lumen { opacity: 0.5; }
  .luminous-toggle-input:checked ~ .luminous-card .luminous-darken { opacity: 0.8; }
  .luminous-toggle-input:checked ~ .luminous-card .luminous-darken .sl { opacity: 0.2; }
  .luminous-toggle-input:checked ~ .luminous-card .luminous-darken .ll { opacity: 1; }
  .luminous-toggle-input:checked ~ .luminous-card .luminous-darken .slt { opacity: 1; }
  .luminous-toggle-input:checked ~ .luminous-card .luminous-darken .srt { opacity: 1; }

  /* handle slides + glows */
  .luminous-toggle-input:checked ~ .luminous-card .luminous-handle {
    transform: translateX(1.58rem);
    background: #00f3ff;
    box-shadow:
      inset 0 1px 12px 0 #fff,
      inset 0 -1px 1px 0 #00f3ffaa,
      0 0 2px 1px #00f3ff44,
      1px 3px 6px 1px #0004;
  }

  .luminous-toggle-input:checked ~ .luminous-card .luminous-toggle::before {
    background: #00f3ffcc;
    box-shadow: 0 0 0.3rem 0.2rem #00f3ff77;
  }

  /* override hover nudge when checked */
  .luminous-toggle-input:checked ~ .luminous-card .luminous-toggle:hover .luminous-handle {
    transform: translateX(1.58rem);
  }

  /* NAME REVEAL */
  .luminous-toggle-input:checked ~ .luminous-card .luminous-center-name {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }

  .luminous-toggle-input:checked ~ .luminous-card .luminous-center-name .the-name {
    text-shadow:
      0 0 10px #00f3ffdd,
      0 0 24px #00f3ff66,
      0 0 48px #00f3ff22;
  }
`;

export const LuminousCard: React.FC<LuminousCardProps> = ({ name, cat, val, phone, link, onDeploy }) => {
  const uid = useId().replace(/:/g, '');
  const inputId = `lum-${uid}`;

  return (
    <StyledWrapper>
      <div className="luminous-card-container">
        <input type="checkbox" className="luminous-toggle-input" id={inputId} />

        <label htmlFor={inputId} className="luminous-card">

          {/* ── Light FX ── */}
          <div className="luminous-light-layer">
            <div className="luminous-slit" />
            <div className="luminous-lumen">
              <div className="min" /><div className="mid" /><div className="hi" />
            </div>
            <div className="luminous-darken">
              <div className="sl" /><div className="ll" />
              <div className="slt" /><div className="srt" />
            </div>
          </div>

          {/* ── Center name — completely invisible until light on ── */}
          <div className="luminous-center-name">
            <div className="the-name">{name}</div>
            <div className="the-val">Yield: {val}</div>
          </div>

          {/* ── Bottom content ── */}
          <div className="luminous-content">

            {/* Category badge */}
            <div style={{ marginBottom: '0.7rem' }}>
              <span style={{
                padding: '0.2rem 0.6rem',
                borderRadius: '0.35rem',
                fontSize: '0.55rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                background: 'rgba(0,243,255,0.07)',
                color: '#00f3ff88',
                border: '1px solid rgba(0,243,255,0.15)'
              }}>
                {cat}
              </span>
            </div>

            {/* Contact info */}
            <div style={{
              background: 'rgba(0,0,0,0.35)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '0.7rem',
              padding: '0.55rem 0.7rem',
              marginBottom: '0.7rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.55rem', color: '#666' }}>
                <Phone size={10} style={{ color: '#4ade80', flexShrink: 0 }} />
                <span style={{ fontFamily: 'monospace' }}>{phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.55rem', color: '#00f3ff66' }}>
                <Globe size={10} style={{ flexShrink: 0 }} />
                <a
                  href={`https://${link}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => e.stopPropagation()}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none', color: 'inherit' }}
                >
                  {link} <ExternalLink size={8} style={{ opacity: 0.5 }} />
                </a>
              </div>
            </div>

            {/* Bottom row: deploy + toggle switch */}
            <div style={{ position: 'relative', height: '2rem' }}>
              <button
                className="deploy-btn"
                onClick={e => { e.preventDefault(); e.stopPropagation(); onDeploy?.(); }}
              >
                Deploy Integration
              </button>

              {/* Exact template toggle switch */}
              <div className="luminous-toggle">
                <div className="luminous-handle" />
                <span className="luminous-toggle-label">Activate Lumen</span>
              </div>
            </div>

          </div>
        </label>
      </div>
    </StyledWrapper>
  );
};
