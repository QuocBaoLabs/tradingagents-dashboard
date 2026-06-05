import { useEffect, useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { generatePriceData } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    return (
      <div style={{ background: 'rgba(10,14,26,0.96)', border: '1px solid #0ea5e9', borderRadius: '6px', padding: '8px 12px', fontSize: '11px' }}>
        <div style={{ color: '#94a3b8', marginBottom: '3px' }}>{label}</div>
        <div style={{ color: '#0ea5e9', fontWeight: 700, fontSize: '13px' }}>
          ${val.toLocaleString('vi-VN', { maximumFractionDigits: 2 })}
        </div>
      </div>
    );
  }
  return null;
};

interface Props {
  symbol?: string;
  basePrice?: number;
}

export default function PriceChart({ symbol = 'BTC/USDT', basePrice = 67432 }: Props) {
  const [data, setData] = useState(() => generatePriceData(basePrice, 60));
  const [livePrice, setLivePrice] = useState(basePrice);
  const [priceChange, setPriceChange] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const last = prev[prev.length - 1];
        const newPrice = last.price * (1 + (Math.random() - 0.48) * 0.01);
        const now = new Date();
        const newPoint = {
          time: now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
          price: parseFloat(newPrice.toFixed(2)),
          volume: Math.floor(Math.random() * 5000000 + 1000000),
        };
        const updated = [...prev.slice(1), newPoint];
        setLivePrice(newPrice);
        setPriceChange(newPrice - prev[0].price);
        return updated;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const isUp = priceChange >= 0;
  const color = isUp ? '#10b981' : '#ef4444';
  const firstPrice = data[0]?.price ?? basePrice;

  const formatPrice = (v: number) => {
    if (v > 1000) return `$${v.toLocaleString('vi-VN', { maximumFractionDigits: 0 })}`;
    if (v > 1) return `$${v.toFixed(2)}`;
    return `$${v.toFixed(4)}`;
  };

  const TIMEFRAMES = ['1m', '5m', '15m', '1H', '1D'];
  const [activeFrame, setActiveFrame] = useState(2);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '18px' }}>₿</span>
            <span style={{ fontSize: '15px', fontWeight: 700, color: '#e2e8f0' }}>{symbol}</span>
          </div>
          <span style={{ fontSize: '20px', fontWeight: 800, color: '#e2e8f0', fontVariantNumeric: 'tabular-nums' }}>
            {formatPrice(livePrice)}
          </span>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color,
              background: color + '1a',
              padding: '2px 8px',
              borderRadius: '4px',
              border: `1px solid ${color}40`,
            }}
          >
            {isUp ? '▲' : '▼'} {formatPrice(Math.abs(priceChange))} ({((priceChange / firstPrice) * 100).toFixed(2)}%)
          </span>
        </div>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <span style={{ fontSize: '9px', color: '#334155', marginRight: '4px' }}>KHUNG THỜI GIAN:</span>
          {TIMEFRAMES.map((t, i) => (
            <button
              key={t}
              onClick={() => setActiveFrame(i)}
              style={{
                fontSize: '10px',
                padding: '2px 7px',
                borderRadius: '4px',
                border: i === activeFrame ? '1px solid #0ea5e9' : '1px solid #1e2d4a',
                background: i === activeFrame ? 'rgba(14,165,233,0.15)' : 'transparent',
                color: i === activeFrame ? '#0ea5e9' : '#64748b',
                cursor: 'pointer',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div style={{ flex: 1, minHeight: '160px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,74,0.5)" vertical={false} />
            <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#475569' }} tickLine={false} axisLine={false} interval={9} />
            <YAxis
              tick={{ fontSize: 9, fill: '#475569' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={v => v > 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v.toFixed(0)}`}
              domain={['auto', 'auto']}
              width={50}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={firstPrice} stroke="#334155" strokeDasharray="4 4" strokeWidth={1} />
            <Area
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={2}
              fill="url(#priceGradient)"
              dot={false}
              activeDot={{ r: 4, fill: color, stroke: '#0a0e1a', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
