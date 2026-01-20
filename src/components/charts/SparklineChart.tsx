import React from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

interface SparklineChartProps {
  data: number[];
  color?: string;
  height?: number;
  isPositive?: boolean;
}

export const SparklineChart: React.FC<SparklineChartProps> = ({
  data,
  color,
  height = 40,
  isPositive = true,
}) => {
  const chartData = data.map((value, index) => ({ index, value }));
  const strokeColor = color ?? (isPositive ? 'hsl(142, 76%, 36%)' : 'hsl(0, 84%, 60%)');

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={chartData}>
        <YAxis domain={['dataMin', 'dataMax']} hide />
        <Line
          type="monotone"
          dataKey="value"
          stroke={strokeColor}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
