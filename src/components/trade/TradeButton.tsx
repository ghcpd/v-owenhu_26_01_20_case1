import React from 'react';
import { Button } from '@/components/ui/button';
import type { TradeSide } from '@/types';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface TradeButtonProps {
  side: TradeSide;
  onClick: () => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
}

export const TradeButton: React.FC<TradeButtonProps> = ({
  side,
  onClick,
  disabled = false,
  size = 'md',
  iconOnly = false,
}) => {
  const isBuy = side === 'BUY';
  const Icon = isBuy ? TrendingUp : TrendingDown;

  const sizeClasses = {
    sm: iconOnly ? 'h-8 w-8' : 'h-8 px-3 text-xs',
    md: iconOnly ? 'h-10 w-10' : 'h-10 px-4 text-sm',
    lg: iconOnly ? 'h-12 w-12' : 'h-12 px-6 text-base',
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  return (
    <Button
      variant={isBuy ? 'success' : 'destructive'}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        sizeClasses[size],
        'font-semibold transition-all',
        iconOnly && 'p-0'
      )}
    >
      <Icon className={cn(iconSizes[size], !iconOnly && 'mr-2')} />
      {!iconOnly && (isBuy ? 'Buy' : 'Sell')}
    </Button>
  );
};
