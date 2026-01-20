import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn, formatCurrency, formatPercent } from '@/lib/utils';

interface PriceIndicatorProps {
  price: number;
  change: number;
  changePercent: number;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const PriceIndicator: React.FC<PriceIndicatorProps> = ({
  price,
  change,
  changePercent,
  size = 'md',
  showIcon = true,
}) => {
  const isPositive = changePercent > 0;
  const isNeutral = changePercent === 0;

  const sizeClasses = {
    sm: {
      price: 'text-sm font-medium',
      change: 'text-xs',
      icon: 'h-3 w-3',
    },
    md: {
      price: 'text-lg font-semibold',
      change: 'text-sm',
      icon: 'h-4 w-4',
    },
    lg: {
      price: 'text-2xl font-bold',
      change: 'text-base',
      icon: 'h-5 w-5',
    },
  };

  const Icon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;

  return (
    <div className="flex flex-col">
      <span className={cn(sizeClasses[size].price, 'text-foreground')}>
        {formatCurrency(price)}
      </span>
      <div
        className={cn(
          'flex items-center gap-1',
          sizeClasses[size].change,
          isNeutral
            ? 'text-muted-foreground'
            : isPositive
            ? 'text-success'
            : 'text-destructive'
        )}
      >
        {showIcon && <Icon className={sizeClasses[size].icon} />}
        <span>
          {isPositive ? '+' : ''}
          {formatCurrency(change)}
        </span>
        <span>({formatPercent(changePercent)})</span>
      </div>
    </div>
  );
};
