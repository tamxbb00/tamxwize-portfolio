import React, { useEffect, useRef, useState } from 'react';
import { TECH_ICONS } from './techIcons';
import { EXTRA_ICONS } from './extraIcons';
import { TECH_STACK } from '../data/portfolioData';

const TOOLS = TECH_STACK.map((label) => {
  const icon = [...TECH_ICONS, ...EXTRA_ICONS].find((i) => i.label.toLowerCase() === label.toLowerCase());
  return { label, color: icon?.color ?? '#ff2a3b', path: icon?.path ?? '' };
});

/* SECONDS_PER_TILE: bigger = slower (5 = average slow, 8 = very slow, 3 = faster) */
const SECONDS_PER_TILE = 5;
const TILE_STEP_PX = 176;
const MIN_HALF_WIDTH = 1800;

const REPEATS = Math.max(1, Math.ceil(MIN_HALF_WIDTH / (TOOLS.length * TILE_STEP_PX)));
const DURATION = `${TOOLS.length * REPEATS * SECONDS_PER_TILE}s`;

/* Going back: tiles leave one by one (0.08s apart, 0.5s each), then the loop returns */
const LEAVE_MS = (TOOLS.length - 1) * 80 + 550;

const Tile: React.FC<{ tool: (typeof TOOLS)[number]; hidden?: boolean; pop?: number; leaving?: boolean }> = ({
  tool,
  hidden,
  pop,
  leaving,
}) => (
  <li
    className={`tech-slot shrink-0${pop !== undefined ? (leaving ? ' tech-out' : ' tech-pop') : ''}`}
    style={
      pop !== undefined
        ? ({ ['--i' as string]: pop, ['--n' as string]: TOOLS.length } as React.CSSProperties)
        : undefined
    }
    aria-hidden={hidden || undefined}
  >
    <div
      tabIndex={hidden ? -1 : 0}
      className="tech-card glass glass-grid-card group w-[132px] h-[190px] md:w-[148px] md:h-[216px] xl:w-[152px] xl:h-[224px] rounded-3xl flex flex-col items-center justify-center gap-5 px-2 select-none outline-none"
    >
      <span className="tech-logo shrink-0 flex items-center justify-center w-14 h-14 md:w-16 md:h-16">
        <svg
          viewBox="0 0 24 24"
          role="img"
          aria-label={tool.label}
          preserveAspectRatio="xMidYMid meet"
          className="block w-full h-full transition-transform duration-300 group-hover:scale-110"
          style={{ fill: tool.color, filter: `drop-shadow(0 0 10px ${tool.color}55)` }}
        >
          {tool.path ? (
            <path d={tool.path} />
          ) : (
            <text x="12" y="17" textAnchor="middle" fontSize="16" fontWeight="800">
              {tool.label.charAt(0).toUpperCase()}
            </text>
          )}
        </svg>
      </span>
      <span className="text-xs md:text-sm font-semibold text-gray-400 group-hover:text-gray-100 transition-colors text-center leading-tight whitespace-pre-line">
        {tool.label}
      </span>
    </div>
  </li>
);

export const SoftwareStrip: React.FC = () => {
  const [mode, setMode] = useState<'loop' | 'grid' | 'leaving'>('loop');
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const toggle = () => {
    if (mode === 'loop') {
      setMode('grid');
    } else if (mode === 'grid') {
      setMode('leaving');
      timer.current = window.setTimeout(() => setMode('loop'), LEAVE_MS);
    }
  };
  const half = Array.from({ length: REPEATS }, () => TOOLS).flat();

  return (
    <div className="relative w-full max-w-7xl mt-24 z-10 flex flex-col items-center">
      <div className="red-halo" aria-hidden="true" />
      <span className="relative text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-4">
        Languages &amp; Tools
      </span>
      <h3 className="relative text-4xl md:text-6xl font-black tracking-tight uppercase text-white mb-6">
        MY TECH STACK.
      </h3>

      <button
        type="button"
        onClick={toggle}
        disabled={mode === 'leaving'}
        aria-pressed={mode !== 'loop'}
        className="tech-btn relative mb-2 text-xs md:text-sm font-black uppercase tracking-[0.18em] px-7 py-3 rounded-full text-gray-100"
      >
        {mode === 'loop' ? 'Show All Tools' : 'Back to Loop'}
      </button>

      <div className="matrix-item relative w-full">
        {mode !== 'loop' ? (
          <ul key="grid" className="tech-grid" aria-label="Tech stack">
            {TOOLS.map((tool, i) => (
              <Tile key={tool.label} tool={tool} pop={i} leaving={mode === 'leaving'} />
            ))}
          </ul>
        ) : (
          <div key="loop" className="tech-marquee tech-loop-in" style={{ ['--tech-duration' as string]: DURATION }}>
            <div className="tech-track">
              <ul className="tech-set" aria-label="Tech stack">
                {half.map((tool, i) => (
                  <Tile key={`a-${tool.label}-${i}`} tool={tool} />
                ))}
              </ul>
              <ul className="tech-set" aria-hidden="true">
                {half.map((tool, i) => (
                  <Tile key={`b-${tool.label}-${i}`} tool={tool} hidden />
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};