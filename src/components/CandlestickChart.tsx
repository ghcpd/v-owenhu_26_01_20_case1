import { PricePoint } from '@data/types';

interface CandlestickChartProps {
  data: PricePoint[];
  height?: number;
}

export const CandlestickChart = ({ data, height = 260 }: CandlestickChartProps) => {
  if (data.length === 0) return null;
  const width = 640;
  const max = Math.max(...data.map(d => d.high));
  const min = Math.min(...data.map(d => d.low));
  const range = max - min || 1;
  const candleWidth = width / data.length;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="rounded-xl bg-slate-900/80">
      {data.map((d, idx) => {
        const x = idx * candleWidth + candleWidth * 0.25;
        const highY = ((max - d.high) / range) * height;
        const lowY = ((max - d.low) / range) * height;
        const openY = ((max - d.open) / range) * height;
        const closeY = ((max - d.close) / range) * height;
        const isUp = d.close >= d.open;
        const color = isUp ? '#22c55e' : '#f87171';
        return (
          <g key={d.t}>
            <line x1={x + candleWidth * 0.25} x2={x + candleWidth * 0.25} y1={highY} y2={lowY} stroke={color} strokeWidth={1.5} />
            <rect
              x={x}
              y={isUp ? closeY : openY}
              width={candleWidth * 0.5}
              height={Math.max(2, Math.abs(openY - closeY))}
              fill={color}
              rx={2}
            />
          </g>
        );
      })}
    </svg>
  );
};
