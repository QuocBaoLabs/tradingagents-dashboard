import { useState, useEffect } from 'react';
import { AGENTS } from '../data/mockData';

const STATUS_COLORS: Record<string, string> = {
  'đang phân tích': '#0ea5e9',
  'đang theo dõi': '#8b5cf6',
  'đang tính toán': '#06b6d4',
  'đang đọc': '#f59e0b',
  'đang quét': '#ec4899',
  'đang tranh luận': '#10b981',
  'đang phản biện': '#ef4444',
  'đang cảnh báo': '#f97316',
  'đang cân nhắc': '#94a3b8',
  'đang quyết định': '#a78bfa',
  'đang thuyết phục': '#f97316',
};

export default function AgentPanel() {
  const [agents, setAgents] = useState(AGENTS);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prev =>
        prev.map(a => ({
          ...a,
          confidence: Math.min(99, Math.max(20, a.confidence + Math.floor((Math.random() - 0.5) * 6))),
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const ROLE_ORDER = ['Phân Tích', 'Nghiên Cứu', 'Quản Lý RR', 'Quản Lý'];

  const grouped = ROLE_ORDER.map(role => ({
    role,
    agents: agents.filter(a => a.role === role),
  })).filter(g => g.agents.length > 0);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '5px', overflowY: 'auto' }}>
      {grouped.map(({ role, agents: roleAgents }) => (
        <div key={role}>
          <div
            style={{
              fontSize: '8px',
              color: '#475569',
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '3px',
              paddingLeft: '2px',
            }}
          >
            ▸ Đội {role}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {roleAgents.map(agent => {
              const isSelected = selected === agent.id;
              const signalColor =
                agent.signal.includes('MUA') || agent.signal === 'TĂNG GIÁ'
                  ? '#10b981'
                  : agent.signal === 'GIẢM GIÁ' || agent.signal === 'BÁN'
                  ? '#ef4444'
                  : '#f59e0b';
              const statusColor = STATUS_COLORS[agent.status] || '#94a3b8';

              return (
                <div
                  key={agent.id}
                  onClick={() => setSelected(isSelected ? null : agent.id)}
                  style={{
                    background: isSelected ? `${agent.color}18` : 'rgba(13,21,48,0.6)',
                    border: `1px solid ${isSelected ? agent.color : '#1e2d4a'}`,
                    borderRadius: '6px',
                    padding: '5px 7px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? `0 0 10px ${agent.color}25` : 'none',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span style={{ fontSize: '13px' }}>{agent.icon}</span>
                      <div>
                        <div style={{ fontSize: '9.5px', fontWeight: 600, color: '#cbd5e1', lineHeight: 1.2 }}>
                          {agent.name}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                          <div
                            style={{
                              width: '5px',
                              height: '5px',
                              borderRadius: '50%',
                              background: statusColor,
                              boxShadow: `0 0 4px ${statusColor}`,
                            }}
                          />
                          <span style={{ fontSize: '8px', color: statusColor }}>
                            {agent.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontSize: '8px',
                          fontWeight: 700,
                          color: signalColor,
                          background: signalColor + '1a',
                          padding: '1px 5px',
                          borderRadius: '3px',
                          border: `1px solid ${signalColor}35`,
                        }}
                      >
                        {agent.signal}
                      </div>
                      <div style={{ fontSize: '8px', color: '#475569', marginTop: '2px' }}>
                        {agent.confidence}% tin cậy
                      </div>
                    </div>
                  </div>

                  {/* Confidence bar */}
                  <div
                    style={{
                      marginTop: '4px',
                      height: '2px',
                      background: '#1e2d4a',
                      borderRadius: '1px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${agent.confidence}%`,
                        background: `linear-gradient(90deg, ${agent.color}, ${signalColor})`,
                        borderRadius: '1px',
                        transition: 'width 0.5s ease',
                      }}
                    />
                  </div>

                  {/* Expanded thought */}
                  {isSelected && (
                    <div
                      style={{
                        marginTop: '5px',
                        fontSize: '8.5px',
                        color: agent.color,
                        background: agent.color + '10',
                        borderRadius: '4px',
                        padding: '3px 6px',
                        fontStyle: 'italic',
                        animation: 'fade-in-up 0.2s ease-out',
                      }}
                    >
                      💭 "{agent.thought}"
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
