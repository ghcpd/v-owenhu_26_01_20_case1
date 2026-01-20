import React from 'react';
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import type { PricePoint } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface CandlestickChartProps {
  data: PricePoint[];
  height?: number;
}

interface CandleData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  isUp: boolean;
  candleBody: [number, number];
  wick: [number, number];
}

export const CandlestickChart: React.FC<CandlestickChartProps> = ({ data, height = 400 }) => {
  const chartData: CandleData[] = data.map((point) => {
    const isUp = point.close >= point.open;
    return {
      date: new Date(point.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      open: point.open,
      high: point.high,
      low: point.low,
      close: point.close,
      volume: point.volume,
      isUp,
      candleBody: isUp ? [point.open, point.close] : [point.close, point.open],
      wick: [point.low, point.high],
    };
  });

  const prices = data.flatMap((d) => [d.high, d.low]);
  const minPrice = Math.min(...prices) * 0.99;
  const maxPrice = Math.max(...prices) * 1.01;
  const avgPrice = (minPrice + maxPrice) / 2;

  interface TooltipPayloadItem {
    payload: CandleData;
  }

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: TooltipPayloadItem[] }) => {
    if (active && payload && payload.length > 0) {
      const d = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">{d.date}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
            <span className="text-muted-foreground">Open:</span>
            <span className="text-foreground">{formatCurrency(d.open)}</span>
            <span className="text-muted-foreground">High:</span>
            <span className="text-success">{formatCurrency(d.high)}</span>
            <span className="text-muted-foreground">Low:</span>
            <span className="text-destructive">{formatCurrency(d.low)}</span>
            <span className="text-muted-foreground">Close:</span>
            <span className={d.isUp ? 'text-success' : 'text-destructive'}>
              {formatCurrency(d.close)}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
        <XAxis
          dataKey="date"
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
          tickLine={{ stroke: 'hsl(var(--border))' }}
          axisLine={{ stroke: 'hsl(var(--border))' }}
        />
        <YAxis
          domain={[minPrice, maxPrice]}
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
          tickLine={{ stroke: 'hsl(var(--border))' }}
          axisLine={{ stroke: 'hsl(var(--border))' }}
          tickFormatter={(value: number) => formatCurrency(value)}
          width={80}
        />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine y={avgPrice} stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" opacity={0.5} />
        
        {/* Wick (high-low line) */}
        <Bar dataKey="wick" barSize={2} isAnimationActive={false}>
          {chartData.map((entry, index) => (
            <Cell
              key={`wick-${index}`}
              fill={entry.isUp ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)'}
            />
          ))}
        </Bar>
        
        {/* Candle body */}
        <Bar dataKey="candleBody" barSize={8} isAnimationActive={false}>
          {chartData.map((entry, index) => (
            <Cell
              key={`body-${index}`}
              fill={entry.isUp ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)'}
            />
          ))}
        </Bar>
      </ComposedChart>
    </ResponsiveContainer>
  );
};
