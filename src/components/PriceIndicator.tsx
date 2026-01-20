import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn, formatNumber, getPriceChangeColor } from '@/lib/utils';

interface PriceIndicatorProps {
  change: number;
  changePercent: number;
  showIcon?: boolean;
  className?: string;
}

export const PriceIndicator: React.FC<PriceIndicatorProps> = ({
  change,
  changePercent,
  showIcon = true,
  className,
}) => {
  const isPositive = change > 0;
  const isNegative = change < 0;

  const Icon = isPositive ? TrendingUp : isNegative ? TrendingDown : Minus;

  return (
    <div className={cn('flex items-center gap-1', getPriceChangeColor(change), className)}>
      {showIcon && <Icon className="h-3 w-3" />}
      <span className="font-medium">
        {isPositive && '+'}
        {formatNumber(Math.abs(change))}
      </span>
      <span className="text-xs">
        ({isPositive && '+'}
        {formatNumber(Math.abs(changePercent))}%)
      </span>
    </div>
  );
};
