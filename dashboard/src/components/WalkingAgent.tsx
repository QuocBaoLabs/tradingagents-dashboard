import { useEffect, useRef, useState } from 'react';
import { useSpeed } from '../context/SpeedContext';

interface Props {
  agent: {
    id: string;
    name: string;
    color: string;
    icon: string;
    thoughts: string[];
    walkSpeed: number;
    lane: number;
    direction: string;
    signal: string;
    role: string;
  };
  index: number;
  containerWidth: number;
}

export default function WalkingAgent({ agent, index, containerWidth }: Props) {
  const { speed } = useSpeed();
  const [thoughtIdx, setThoughtIdx] = useState(0);
  const [showThought, setShowThought] = useState(false);
  const [flip, setFlip] = useState(agent.direction === 'left');
  const posRef = useRef(-100);
  const speedRef = useRef(speed);
  const animRef = useRef<number>();
  const [pos, setPos] = useState(-100 - index * 200);

  // Keep speedRef in sync with context
  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    const baseSpeed = agent.walkSpeed * 0.35;
    const offset = index * 220 + Math.random() * 100;
    posRef.current = agent.direction === 'right' ? -100 - offset : containerWidth + offset;
    setFlip(agent.direction === 'left');

    let dir = agent.direction === 'right' ? 1 : -1;
    let frameCount = 0;

    const animate = () => {
      const currentSpeed = baseSpeed * speedRef.current;
      posRef.current += dir * currentSpeed;
      frameCount++;

      if (posRef.current > containerWidth + 120) {
        posRef.current = -120;
        dir = 1;
        setFlip(false);
      } else if (posRef.current < -120) {
        posRef.current = containerWidth + 120;
        dir = -1;
        setFlip(true);
      }

      // Show thought every ~120 frames at normal speed (adjusts naturally)
      if (frameCount % 120 === 0) {
        setShowThought(true);
        setThoughtIdx(prev => (prev + 1) % agent.thoughts.length);
        setTimeout(() => setShowThought(false), 3000);
      }

      setPos(posRef.current);
      animRef.current = requestAnimationFrame(animate);
    };

    const delay = setTimeout(() => {
      animRef.current = requestAnimationFrame(animate);
    }, index * 250);

    return () => {
      clearTimeout(delay);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [containerWidth]);

  const laneY = agent.lane === 0 ? 14 : 44;

  const signalColor =
    agent.signal.includes('MUA') || agent.signal === 'TĂNG GIÁ'
      ? '#10b981'
      : agent.signal === 'GIẢM GIÁ' || agent.signal === 'BÁN'
      ? '#ef4444'
      : '#f59e0b';

  // Animation duration (inversely related to speed, but let CSS handle it)
  const walkDur = Math.max(0.15, 0.4 / (speed || 0.1));

  return (
    <div
      style={{
        position: 'absolute',
        left: pos,
        bottom: laneY,
        transform: flip ? 'scaleX(-1)' : 'scaleX(1)',
        transition: 'none',
        userSelect: 'none',
        zIndex: agent.lane + 1,
      }}
    >
      {/* Thought bubble */}
      {showThought && (
        <div
          style={{
            position: 'absolute',
            bottom: '68px',
            left: flip ? 'auto' : '50%',
            right: flip ? '50%' : 'auto',
            transform: flip ? 'translateX(50%) scaleX(-1)' : 'translateX(-50%)',
            background: 'rgba(10,14,26,0.96)',
            border: `1px solid ${agent.color}`,
            borderRadius: '8px',
            padding: '4px 8px',
            whiteSpace: 'nowrap',
            fontSize: '9px',
            color: agent.color,
            fontWeight: 600,
            boxShadow: `0 0 10px ${agent.color}40`,
            zIndex: 20,
            animation: 'fade-in-up 0.3s ease-out',
          }}
        >
          {agent.thoughts[thoughtIdx]}
          <div
            style={{
              position: 'absolute',
              bottom: '-5px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '5px solid transparent',
              borderRight: '5px solid transparent',
              borderTop: `5px solid ${agent.color}`,
            }}
          />
        </div>
      )}

      {/* SVG Character */}
      <svg width="44" height="64" viewBox="0 0 44 64" xmlns="http://www.w3.org/2000/svg">
        {/* Shadow */}
        <ellipse cx="22" cy="62" rx="12" ry="3" fill="rgba(0,0,0,0.3)" />

        {/* Legs */}
        <g style={{ animation: `leg-swing-l ${walkDur}s ease-in-out infinite` }}>
          <rect x="16" y="44" width="5" height="14" rx="2" fill={agent.color} opacity="0.9" />
        </g>
        <g style={{ animation: `leg-swing-r ${walkDur}s ease-in-out infinite` }}>
          <rect x="23" y="44" width="5" height="14" rx="2" fill={agent.color} opacity="0.9" />
        </g>

        {/* Body */}
        <g style={{ animation: `bob ${walkDur}s ease-in-out infinite` }}>
          {/* Torso */}
          <rect x="13" y="28" width="18" height="18" rx="4" fill={agent.color} />
          {/* Shirt detail */}
          <rect x="18" y="30" width="8" height="10" rx="2" fill="rgba(255,255,255,0.15)" />
          {/* Tie/badge */}
          <rect x="20" y="31" width="4" height="8" rx="1" fill="rgba(255,255,255,0.3)" />

          {/* Arms */}
          <g style={{ animation: `arm-swing-l ${walkDur}s ease-in-out infinite` }}>
            <rect x="7" y="29" width="6" height="12" rx="3" fill={agent.color} opacity="0.85" />
          </g>
          <g style={{ animation: `arm-swing-r ${walkDur}s ease-in-out infinite` }}>
            <rect x="31" y="29" width="6" height="12" rx="3" fill={agent.color} opacity="0.85" />
          </g>

          {/* Head */}
          <circle cx="22" cy="20" r="10" fill="#f5d0a9" />
          {/* Hair */}
          <ellipse cx="22" cy="12" rx="9" ry="5" fill={agent.color} />
          {/* Eyes */}
          <circle cx="18" cy="20" r="2" fill="#1a1a2e" />
          <circle cx="26" cy="20" r="2" fill="#1a1a2e" />
          <circle cx="18.5" cy="19.5" r="0.8" fill="white" />
          <circle cx="26.5" cy="19.5" r="0.8" fill="white" />
          {/* Smile */}
          <path d="M 18 24 Q 22 27 26 24" stroke="#c97b5a" strokeWidth="1.2" fill="none" strokeLinecap="round" />

          {/* Role initial badge */}
          <text x="22" y="38" textAnchor="middle" fontSize="7" fill="white" fontWeight="bold">
            {agent.role.charAt(0)}
          </text>
        </g>

        {/* Name above */}
        <text x="22" y="8" textAnchor="middle" fontSize="6" fill={agent.color} fontWeight="bold" opacity="0.9">
          {agent.name.split(' ').slice(-1)[0]}
        </text>
      </svg>

      {/* Signal badge */}
      <div
        style={{
          position: 'absolute',
          bottom: '-8px',
          left: '50%',
          transform: flip ? 'translateX(-50%) scaleX(-1)' : 'translateX(-50%)',
          background: signalColor + '22',
          border: `1px solid ${signalColor}`,
          borderRadius: '4px',
          padding: '1px 4px',
          fontSize: '7px',
          color: signalColor,
          fontWeight: 700,
          whiteSpace: 'nowrap',
        }}
      >
        {agent.signal}
      </div>
    </div>
  );
}
