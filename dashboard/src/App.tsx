import { useEffect, useState } from 'react';
import './index.css';
import { SpeedProvider } from './context/SpeedContext';
import MarketTicker from './components/MarketTicker';
import StatsRow from './components/StatsRow';
import PriceChart from './components/PriceChart';
import AgentPanel from './components/AgentPanel';
import ChatFeed from './components/ChatFeed';
import DecisionPanel from './components/DecisionPanel';
import OfficeScene from './components/OfficeScene';

function Header() {
  const [time, setTime] = useState(new Date());
  const marketOpen = true;

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6px 16px',
        background: 'rgba(7,11,20,0.97)',
        borderBottom: '1px solid #1e2d4a',
        height: '56px',
        flexShrink: 0,
      }}
    >
      {/* Logo + Company Name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Animated Logo */}
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #0ea5e9, #8b5cf6, #10b981)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            animation: 'logo-pulse 2.5s ease-in-out infinite',
            flexShrink: 0,
          }}
        >
          🦁
        </div>

        {/* Company name block */}
        <div style={{ position: 'relative' }}>
          {/* Sparkle decorations */}
          {['✦','✧','✦'].map((s, i) => (
            <span
              key={i}
              style={{
                position: 'absolute',
                top: i === 1 ? '-6px' : '2px',
                left: i === 0 ? '-10px' : i === 1 ? '50%' : undefined,
                right: i === 2 ? '-10px' : undefined,
                fontSize: '8px',
                color: ['#f59e0b', '#ec4899', '#0ea5e9'][i],
                animation: `sparkle-float ${1.2 + i * 0.4}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {s}
            </span>
          ))}

          {/* Sub-title above */}
          <div className="company-subtitle" style={{ fontSize: '8px', fontWeight: 600, letterSpacing: '2px', marginBottom: '2px' }}>
            CÔNG TY TNHH 1 THÀNH VIÊN
          </div>

          {/* Main shining name */}
          <div
            className="company-name"
            style={{
              fontSize: '20px',
              fontWeight: 900,
              letterSpacing: '1.5px',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            BẢO LION TRADER
          </div>
        </div>
      </div>

      {/* Center: asset selector */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span style={{ fontSize: '8px', color: '#334155', marginRight: '3px' }}>TÀI SẢN:</span>
        {['BTC/USDT', 'ETH/USDT', 'BNB/USDT', 'SOL/USDT', 'TON/USDT'].map((sym, i) => (
          <button
            key={sym}
            style={{
              fontSize: '10px',
              fontWeight: 600,
              padding: '3px 9px',
              borderRadius: '5px',
              border: i === 0 ? '1px solid #0ea5e9' : '1px solid #1e2d4a',
              background: i === 0 ? 'rgba(14,165,233,0.15)' : 'transparent',
              color: i === 0 ? '#0ea5e9' : '#64748b',
              cursor: 'pointer',
            }}
          >
            {sym}
          </button>
        ))}
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: marketOpen ? '#10b981' : '#ef4444',
              boxShadow: `0 0 6px ${marketOpen ? '#10b981' : '#ef4444'}`,
            }}
          />
          <span style={{ fontSize: '10px', color: marketOpen ? '#10b981' : '#ef4444', fontWeight: 600 }}>
            {marketOpen ? '● THỊ TRƯỜNG MỞ 24/7' : '● THỊ TRƯỜNG ĐÓNG'}
          </span>
        </div>

        <div style={{ width: '1px', height: '20px', background: '#1e2d4a' }} />

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#e2e8f0', fontVariantNumeric: 'tabular-nums' }}>
            {time.toLocaleTimeString('vi-VN', { hour12: false })}
          </div>
          <div style={{ fontSize: '8px', color: '#475569' }}>
            {time.toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric', month: 'numeric', year: 'numeric' })}
          </div>
        </div>

        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '6px',
            background: 'rgba(14,165,233,0.1)',
            border: '1px solid rgba(14,165,233,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '14px',
            position: 'relative',
          }}
        >
          🔔
          <div
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#ef4444',
              border: '1.5px solid #0a0e1a',
              fontSize: '6px',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            3
          </div>
        </div>
      </div>
    </div>
  );
}

function VolumeChart() {
  const [bars, setBars] = useState(() =>
    Array.from({ length: 30 }, () => ({ v: Math.random() * 100 }))
  );

  useEffect(() => {
    const i = setInterval(() => {
      setBars(prev => [...prev.slice(1), { v: Math.random() * 100 }]);
    }, 2500);
    return () => clearInterval(i);
  }, []);

  const max = Math.max(...bars.map(b => b.v));

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: '9px', color: '#64748b', marginBottom: '4px', fontWeight: 600, letterSpacing: '1px' }}>
        KHỐI LƯỢNG GIAO DỊCH
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '2px' }}>
        {bars.map((bar, i) => {
          const pct = (bar.v / max) * 100;
          const isLast = i === bars.length - 1;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${pct}%`,
                background: isLast ? '#0ea5e9' : bar.v > 70 ? 'rgba(16,185,129,0.55)' : 'rgba(14,165,233,0.22)',
                borderRadius: '1px 1px 0 0',
                transition: 'height 0.3s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function TechnicalIndicators() {
  const [rsi, setRsi] = useState(58.4);
  const [macd, setMacd] = useState(2.34);

  useEffect(() => {
    const i = setInterval(() => {
      setRsi(prev => Math.min(80, Math.max(20, prev + (Math.random() - 0.5) * 2)));
      setMacd(prev => parseFloat((prev + (Math.random() - 0.48) * 0.3).toFixed(2)));
    }, 2000);
    return () => clearInterval(i);
  }, []);

  const rsiColor = rsi > 70 ? '#ef4444' : rsi < 30 ? '#10b981' : '#f59e0b';
  const rsiLabel = rsi > 70 ? 'MUA QUÁ' : rsi < 30 ? 'BÁN QUÁ' : 'TRUNG LẬP';

  const indicators = [
    { label: 'RSI (14)', value: rsi.toFixed(1), color: rsiColor, bar: (rsi / 100) * 100, note: rsiLabel },
    { label: 'MACD', value: macd > 0 ? `+${macd}` : `${macd}`, color: macd > 0 ? '#10b981' : '#ef4444', bar: Math.min(100, Math.abs(macd) * 20), note: macd > 0 ? 'TĂNG' : 'GIẢM' },
    { label: 'BB Trên', value: '$69,240', color: '#ef4444', bar: 85, note: 'KHÁNG CỰ' },
    { label: 'BB Giữa', value: '$67,500', color: '#f59e0b', bar: 50, note: 'TRUNG TUYẾN' },
    { label: 'BB Dưới', value: '$65,760', color: '#10b981', bar: 15, note: 'HỖ TRỢ' },
    { label: 'EMA 20', value: '$66,980', color: '#8b5cf6', bar: 45, note: 'TRÊN' },
    { label: 'EMA 50', value: '$64,340', color: '#06b6d4', bar: 35, note: 'TRÊN' },
    { label: 'ATR (14)', value: '1,824', color: '#f97316', bar: 32, note: 'TRUNG BÌNH' },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      <div style={{ fontSize: '8.5px', color: '#475569', letterSpacing: '1.5px', marginBottom: '5px' }}>
        CHỈ SỐ KỸ THUẬT
      </div>
      {indicators.map(ind => (
        <div key={ind.label} style={{ marginBottom: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1px' }}>
            <span style={{ fontSize: '8px', color: '#64748b' }}>{ind.label}</span>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <span style={{ fontSize: '8px', color: ind.color, fontVariantNumeric: 'tabular-nums' }}>{ind.value}</span>
              <span style={{ fontSize: '7px', color: ind.color, background: ind.color + '15', padding: '0 3px', borderRadius: '2px' }}>
                {ind.note}
              </span>
            </div>
          </div>
          <div style={{ height: '2px', background: '#1e2d4a', borderRadius: '1px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${ind.bar}%`, background: ind.color, borderRadius: '1px' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <SpeedProvider>
      <div
        style={{
          height: '100vh',
          width: '100vw',
          display: 'flex',
          flexDirection: 'column',
          background: '#0a0e1a',
          overflow: 'hidden',
          fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
        }}
      >
        <Header />
        <MarketTicker />
        <StatsRow />

        {/* Main Content */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>
          {/* Left — Agent Roster */}
          <div style={{ width: '220px', flexShrink: 0, borderRight: '1px solid #1e2d4a', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '7px 10px', borderBottom: '1px solid #1e2d4a', display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }} />
              <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#94a3b8', letterSpacing: '1px' }}>
                DANH SÁCH AGENTS
              </span>
              <span style={{ marginLeft: 'auto', fontSize: '8px', background: 'rgba(16,185,129,0.18)', color: '#10b981', padding: '1px 5px', borderRadius: '10px' }}>
                11 HOẠT ĐỘNG
              </span>
            </div>
            <div style={{ flex: 1, overflow: 'auto', padding: '7px' }}>
              <AgentPanel />
            </div>
          </div>

          {/* Center — Charts */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <div style={{ flex: 1, padding: '10px 12px', borderBottom: '1px solid #1e2d4a', minHeight: '200px' }}>
              <PriceChart symbol="BTC/USDT" basePrice={67432} />
            </div>

            <div style={{ height: '100px', display: 'flex', borderBottom: '1px solid #1e2d4a', flexShrink: 0 }}>
              <div style={{ flex: 1, padding: '7px 12px', borderRight: '1px solid #1e2d4a' }}>
                <VolumeChart />
              </div>
              <div style={{ width: '280px', flexShrink: 0, padding: '7px 12px' }}>
                <TechnicalIndicators />
              </div>
            </div>

            <OfficeScene />
          </div>

          {/* Right — Chat + Decision */}
          <div style={{ width: '240px', flexShrink: 0, borderLeft: '1px solid #1e2d4a', display: 'flex', flexDirection: 'column' }}>
            {/* Agent Debate */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
              <div style={{ padding: '7px 10px', borderBottom: '1px solid #1e2d4a', display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <span style={{ fontSize: '12px' }}>💬</span>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#94a3b8', letterSpacing: '1px' }}>
                  TRANH LUẬN AGENTS
                </span>
              </div>
              <div style={{ flex: 1, overflow: 'hidden', padding: '7px' }}>
                <ChatFeed />
              </div>
            </div>

            {/* Decision */}
            <div style={{ height: '50%', borderTop: '1px solid #1e2d4a', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
              <div style={{ padding: '7px 10px', borderBottom: '1px solid #1e2d4a', display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                <span style={{ fontSize: '12px' }}>⚡</span>
                <span style={{ fontSize: '9.5px', fontWeight: 700, color: '#94a3b8', letterSpacing: '1px' }}>
                  BỘ MÁY QUYẾT ĐỊNH
                </span>
              </div>
              <div style={{ flex: 1, overflow: 'auto', padding: '7px' }}>
                <DecisionPanel />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SpeedProvider>
  );
}
