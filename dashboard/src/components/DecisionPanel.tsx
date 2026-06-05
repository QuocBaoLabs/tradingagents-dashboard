import { useEffect, useState } from 'react';

const SIGNALS = [
  { label: 'Phân Tích Cơ Bản', value: 78, color: '#0ea5e9', signal: 'TĂNG GIÁ' },
  { label: 'Phân Tích Kỹ Thuật', value: 85, color: '#06b6d4', signal: 'TĂNG GIÁ' },
  { label: 'Tâm Lý Thị Trường', value: 61, color: '#8b5cf6', signal: 'TRUNG LẬP' },
  { label: 'Phân Tích Tin Tức', value: 55, color: '#f59e0b', signal: 'GIẢM GIÁ' },
  { label: 'Mạng Xã Hội', value: 70, color: '#ec4899', signal: 'TĂNG GIÁ' },
];

const RISK_METRICS = [
  { label: 'Phân Bổ Danh Mục', value: '8%', color: '#0ea5e9' },
  { label: 'Dừng Lỗ', value: '-8%', color: '#ef4444' },
  { label: 'Lợi Nhuận Kỳ Vọng', value: '+22%', color: '#10b981' },
  { label: 'Điểm Rủi Ro', value: '4.2/10', color: '#f59e0b' },
];

export default function DecisionPanel() {
  const [confidence, setConfidence] = useState(74);
  const [countdown, setCountdown] = useState(47);

  useEffect(() => {
    const ci = setInterval(() => {
      setConfidence(prev => Math.min(99, Math.max(55, prev + (Math.random() - 0.45) * 4)));
    }, 2500);
    const ct = setInterval(() => {
      setCountdown(prev => prev <= 0 ? 59 : prev - 1);
    }, 1000);
    return () => { clearInterval(ci); clearInterval(ct); };
  }, []);

  const actionColor = '#10b981';
  const bullish = SIGNALS.filter(s => s.signal === 'TĂNG GIÁ').length;
  const bearish = SIGNALS.filter(s => s.signal === 'GIẢM GIÁ').length;
  const neutral = SIGNALS.filter(s => s.signal === 'TRUNG LẬP').length;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '7px', overflowY: 'auto' }}>
      {/* Final Decision */}
      <div
        style={{
          background: `linear-gradient(135deg, ${actionColor}15, ${actionColor}05)`,
          border: `1px solid ${actionColor}55`,
          borderRadius: '8px',
          padding: '8px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ fontSize: '8px', color: '#64748b', letterSpacing: '2px', marginBottom: '3px' }}>
          QUYẾT ĐỊNH QUẢN LÝ DANH MỤC
        </div>
        <div style={{ fontSize: '26px', fontWeight: 900, color: actionColor, letterSpacing: '4px' }}>
          MUA
        </div>
        <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '2px' }}>
          BTC/USDT — DCA 3 lần, 8% danh mục
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            marginTop: '5px',
            background: actionColor + '1a',
            padding: '2px 10px',
            borderRadius: '12px',
          }}
        >
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: actionColor }} />
          <span style={{ fontSize: '9px', color: actionColor, fontWeight: 700 }}>
            {confidence.toFixed(0)}% độ tin cậy
          </span>
        </div>
      </div>

      {/* Signal Voting */}
      <div
        style={{
          background: 'rgba(13,21,48,0.6)',
          border: '1px solid #1e2d4a',
          borderRadius: '7px',
          padding: '7px',
        }}
      >
        <div style={{ fontSize: '8px', color: '#475569', letterSpacing: '2px', marginBottom: '5px' }}>
          TÍN HIỆU PHÂN TÍCH
        </div>

        {/* Vote summary */}
        <div style={{ display: 'flex', gap: '5px', marginBottom: '6px' }}>
          {[
            { label: 'TĂNG', count: bullish, color: '#10b981' },
            { label: 'GIẢM', count: bearish, color: '#ef4444' },
            { label: 'TL', count: neutral, color: '#f59e0b' },
          ].map(v => (
            <div
              key={v.label}
              style={{
                flex: 1,
                background: v.color + '15',
                border: `1px solid ${v.color}35`,
                borderRadius: '4px',
                padding: '3px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 800, color: v.color }}>{v.count}</div>
              <div style={{ fontSize: '7px', color: v.color, opacity: 0.8 }}>{v.label}</div>
            </div>
          ))}
        </div>

        {/* Individual signals */}
        {SIGNALS.map(s => (
          <div key={s.label} style={{ marginBottom: '4px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1px', fontSize: '8px' }}>
              <span style={{ color: '#64748b' }}>{s.label}</span>
              <span style={{
                color: s.signal === 'TĂNG GIÁ' ? '#10b981' : s.signal === 'GIẢM GIÁ' ? '#ef4444' : '#f59e0b',
                fontWeight: 700,
              }}>
                {s.value}%
              </span>
            </div>
            <div style={{ height: '2px', background: '#1e2d4a', borderRadius: '1px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${s.value}%`, background: s.color, borderRadius: '1px' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Risk Metrics */}
      <div
        style={{
          background: 'rgba(13,21,48,0.6)',
          border: '1px solid #1e2d4a',
          borderRadius: '7px',
          padding: '7px',
        }}
      >
        <div style={{ fontSize: '8px', color: '#475569', letterSpacing: '2px', marginBottom: '5px' }}>
          THÔNG SỐ RỦI RO
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px' }}>
          {RISK_METRICS.map(m => (
            <div
              key={m.label}
              style={{
                background: 'rgba(10,14,26,0.5)',
                border: `1px solid ${m.color}25`,
                borderRadius: '5px',
                padding: '4px 6px',
              }}
            >
              <div style={{ fontSize: '7px', color: '#475569', marginBottom: '2px' }}>{m.label}</div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: m.color }}>{m.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Execution countdown */}
      <div
        style={{
          background: 'rgba(16,185,129,0.08)',
          border: '1px solid rgba(16,185,129,0.25)',
          borderRadius: '7px',
          padding: '7px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: '8px', color: '#475569', marginBottom: '2px' }}>THỰC THI LÚC</div>
          <div style={{ fontSize: '10px', color: '#10b981', fontWeight: 700 }}>Mở cửa 09:30 EST</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '8px', color: '#475569' }}>XEM LẠI SAU</div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#10b981', fontVariantNumeric: 'tabular-nums' }}>
            0:{countdown.toString().padStart(2, '0')}
          </div>
        </div>
      </div>
    </div>
  );
}
