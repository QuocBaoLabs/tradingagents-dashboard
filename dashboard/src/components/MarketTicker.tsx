import { useEffect, useState } from 'react';
import { CRYPTO_TICKERS } from '../data/mockData';

export default function MarketTicker() {
  const [tickers, setTickers] = useState(CRYPTO_TICKERS);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev =>
        prev.map(t => {
          const delta = t.price * (Math.random() - 0.49) * 0.004;
          const newPrice = t.price + delta;
          const change = t.change + delta * 0.5;
          const decimals = newPrice < 0.001 ? 8 : newPrice < 1 ? 4 : newPrice < 100 ? 2 : 0;
          return {
            ...t,
            price: parseFloat(newPrice.toFixed(decimals)),
            change: parseFloat(change.toFixed(decimals)),
            pct: parseFloat(((change / (newPrice - change)) * 100).toFixed(2)),
          };
        })
      );
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const doubled = [...tickers, ...tickers];

  const formatPrice = (p: number) => {
    if (p < 0.001) return p.toFixed(8);
    if (p < 1) return p.toFixed(4);
    if (p < 100) return p.toFixed(2);
    return p.toLocaleString('vi-VN');
  };

  return (
    <div
      style={{
        background: 'rgba(7,11,20,0.95)',
        borderBottom: '1px solid #1e2d4a',
        padding: '4px 0',
        overflow: 'hidden',
        height: '28px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        className="ticker-content"
        style={{
          display: 'flex',
          alignItems: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {doubled.map((t, i) => {
          const isUp = t.change >= 0;
          const color = isUp ? '#10b981' : '#ef4444';
          return (
            <span
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '0 14px',
                fontSize: '11px',
                borderRight: '1px solid #1e2d4a',
              }}
            >
              <span style={{ fontWeight: 700, color: '#94a3b8' }}>{t.symbol}</span>
              <span style={{ color: '#e2e8f0', fontVariantNumeric: 'tabular-nums' }}>
                ${formatPrice(t.price)}
              </span>
              <span style={{ color, fontSize: '10px' }}>
                {isUp ? '▲' : '▼'} {Math.abs(t.pct).toFixed(2)}%
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
