import { useEffect, useRef, useState } from 'react';
import { AGENTS, MESSAGES } from '../data/mockData';

export default function ChatFeed() {
  const [visibleMessages, setVisibleMessages] = useState<typeof MESSAGES>([]);
  const [msgIdx, setMsgIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(prev => {
        const next = (prev + 1) % MESSAGES.length;
        setVisibleMessages(cur => [...cur, MESSAGES[next]].slice(-20));
        return next;
      });
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages]);

  const getAgent = (id: string) => AGENTS.find(a => a.id === id);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {visibleMessages.map((msg, i) => {
          const agent = getAgent(msg.agent);
          if (!agent) return null;
          const isDecision = msg.agent === 'portfolio';

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                gap: '7px',
                animation: 'slide-in 0.3s ease-out',
                background: isDecision ? 'rgba(167,139,250,0.1)' : 'rgba(13,21,48,0.5)',
                border: `1px solid ${isDecision ? '#a78bfa' : '#1e2d4a'}`,
                borderRadius: '6px',
                padding: '5px 7px',
                boxShadow: isDecision ? '0 0 12px rgba(167,139,250,0.15)' : 'none',
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: agent.color + '1a',
                  border: `1.5px solid ${agent.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  flexShrink: 0,
                }}
              >
                {agent.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                  <span style={{ fontSize: '8.5px', fontWeight: 700, color: agent.color }}>
                    {agent.name}
                  </span>
                  <span style={{ fontSize: '8px', color: '#475569' }}>{msg.time}</span>
                </div>
                <p style={{ fontSize: '9.5px', color: '#cbd5e1', lineHeight: 1.4, margin: 0 }}>
                  {msg.text}
                </p>
              </div>
            </div>
          );
        })}

        {visibleMessages.length === 0 && (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155', fontSize: '10px' }}>
            Agents đang khởi động...
          </div>
        )}
      </div>

      {/* Typing indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 0 0', borderTop: '1px solid #1e2d4a', marginTop: '5px' }}>
        <div style={{ display: 'flex', gap: '3px' }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#0ea5e9', animationDelay: `${i * 0.15}s`, animation: 'fade-in-up 0.6s ease-in-out infinite alternate' }} />
          ))}
        </div>
        <span style={{ fontSize: '8.5px', color: '#475569' }}>
          {AGENTS[msgIdx % AGENTS.length]?.name} đang phân tích...
        </span>
      </div>
    </div>
  );
}
