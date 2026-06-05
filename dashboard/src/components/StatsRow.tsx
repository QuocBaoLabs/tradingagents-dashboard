import { useEffect, useState } from 'react';

const STATS = [
  { label: 'Agents Hoạt Động', value: 11, unit: '', color: '#0ea5e9', icon: '🤖' },
  { label: 'Lần Phân Tích', value: 1847, unit: '', color: '#8b5cf6', icon: '📊' },
  { label: 'Tỷ Lệ Thắng', value: 73.2, unit: '%', color: '#10b981', icon: '🎯' },
  { label: 'Lợi Nhuận', value: 34.7, unit: '%', color: '#10b981', icon: '📈' },
  { label: 'Chỉ Số Sharpe', value: 1.87, unit: '', color: '#f59e0b', icon: '⚡' },
  { label: 'Lệnh Hôm Nay', value: 8, unit: '', color: '#06b6d4', icon: '✅' },
  { label: 'Độ Tin Cậy TB', value: 68.4, unit: '%', color: '#a78bfa', icon: '🧠' },
  { label: 'Sụt Giảm Tối Đa', value: -12.3, unit: '%', color: '#ef4444', icon: '📉' },
];

export default function StatsRow() {
  const [stats, setStats] = useState(STATS);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev =>
        prev.map(s => {
          if (s.label === 'Agents Hoạt Động' || s.label === 'Lệnh Hôm Nay') return s;
          const delta = (Math.random() - 0.49) * Math.abs(s.value) * 0.01;
          return { ...s, value: parseFloat((s.value + delta).toFixed(1)) };
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',
        gap: '5px',
        padding: '5px 6px',
        background: 'rgba(7,11,20,0.5)',
        borderBottom: '1px solid #1e2d4a',
      }}
    >
      {stats.map(s => (
        <div
          key={s.label}
          style={{
            background: 'rgba(13,21,48,0.7)',
            border: `1px solid ${s.color}22`,
            borderRadius: '5px',
            padding: '5px 6px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '11px', marginBottom: '1px' }}>{s.icon}</div>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 800,
              color: s.color,
              fontVariantNumeric: 'tabular-nums',
              lineHeight: 1,
            }}
          >
            {s.value > 0 && s.unit === '%' && s.label === 'Lợi Nhuận'
              ? `+${s.value}`
              : s.value}
            {s.unit}
          </div>
          <div style={{ fontSize: '7.5px', color: '#475569', marginTop: '2px', lineHeight: 1 }}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}
