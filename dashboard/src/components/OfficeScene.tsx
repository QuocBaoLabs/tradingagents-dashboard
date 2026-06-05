import { useEffect, useRef, useState } from 'react';
import { AGENTS } from '../data/mockData';
import WalkingAgent from './WalkingAgent';
import { useSpeed } from '../context/SpeedContext';

export default function OfficeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const { speed, setSpeed } = useSpeed();

  useEffect(() => {
    const update = () => {
      if (containerRef.current) setWidth(containerRef.current.offsetWidth);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const speedLabel =
    speed < 0.3 ? '🐌 Rất chậm' :
    speed < 0.6 ? '🚶 Chậm' :
    speed < 1.1 ? '🏃 Bình thường' :
    speed < 1.8 ? '⚡ Nhanh' :
    '🚀 Rất nhanh';

  return (
    <div style={{ flexShrink: 0 }}>
      {/* Speed control bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '5px 14px',
          background: 'rgba(7,11,20,0.9)',
          borderTop: '1px solid #1e2d4a',
          height: '34px',
        }}
      >
        <span style={{ fontSize: '9px', color: '#475569', letterSpacing: '1px', whiteSpace: 'nowrap' }}>
          TỐC ĐỘ NHÂN VIÊN
        </span>
        <input
          type="range"
          min={0.1}
          max={3}
          step={0.05}
          value={speed}
          onChange={e => setSpeed(parseFloat(e.target.value))}
          style={{
            flex: 1,
            maxWidth: '200px',
            height: '4px',
            accentColor: '#0ea5e9',
            cursor: 'pointer',
          }}
        />
        <span
          style={{
            fontSize: '10px',
            fontWeight: 600,
            color: '#0ea5e9',
            minWidth: '90px',
          }}
        >
          {speedLabel}
        </span>
        <span style={{ fontSize: '9px', color: '#334155', fontVariantNumeric: 'tabular-nums' }}>
          {speed.toFixed(2)}x
        </span>
      </div>

      {/* Office floor */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          height: '120px',
          background: 'linear-gradient(180deg, #060a14 0%, #0a0e1a 40%, #0d1530 100%)',
          borderTop: '1px solid #1e2d4a',
          overflow: 'hidden',
        }}
      >
        {/* Grid floor */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(14,165,233,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.04) 1px, transparent 1px)',
            backgroundSize: '60px 30px',
          }}
        />

        {/* Lane lines */}
        {[80, 40].map((bottom, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom,
              left: 0,
              right: 0,
              height: '1px',
              background: `linear-gradient(90deg, transparent, rgba(${i === 0 ? '14,165,233' : '139,92,246'},0.18), transparent)`,
            }}
          />
        ))}

        {/* Floor glow */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: 'linear-gradient(90deg, transparent, #0ea5e9, #8b5cf6, #10b981, #0ea5e9, transparent)',
            opacity: 0.35,
          }}
        />

        {/* Decorative desk elements */}
        {[0.08, 0.25, 0.45, 0.65, 0.82].map((pct, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              bottom: '92px',
              left: `${pct * 100}%`,
              width: '38px',
              height: '18px',
              background: 'rgba(14,165,233,0.05)',
              border: '1px solid rgba(14,165,233,0.08)',
              borderRadius: '2px',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '2px',
                left: '4px',
                right: '4px',
                bottom: '2px',
                background: `rgba(${i % 3 === 0 ? '14,165,233' : i % 3 === 1 ? '139,92,246' : '16,185,129'},0.12)`,
                borderRadius: '1px',
              }}
            />
          </div>
        ))}

        {/* Walking agents */}
        {width > 0 && AGENTS.map((agent, i) => (
          <WalkingAgent
            key={agent.id}
            agent={agent}
            index={i}
            containerWidth={width}
          />
        ))}

        {/* Label */}
        <div
          style={{
            position: 'absolute',
            top: '6px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '8px',
            color: 'rgba(14,165,233,0.35)',
            letterSpacing: '3px',
            fontWeight: 700,
          }}
        >
          ◈ SÀN GIAO DỊCH — 11 AI AGENTS ĐANG HOẠT ĐỘNG ◈
        </div>
      </div>
    </div>
  );
}
