import React from 'react';
import { TradeButton } from './TradeButton';
import { usePortfolioStore } from '@/store/portfolioStore';
import { cn } from '@/lib/utils';

interface QuickTradeBarProps {
  symbol: string;
  className?: string;
  compact?: boolean;
}

export const QuickTradeBar: React.FC<QuickTradeBarProps> = ({
  symbol,
  className,
  compact = false,
}) => {
  const { openOrderModal } = usePortfolioStore();

  return (
    <div
      className={cn(
        'flex items-center gap-2',
        compact ? 'gap-1' : 'gap-3',
        className
      )}
    >
      <TradeButton
        side="BUY"
        onClick={() => openOrderModal(symbol, 'BUY')}
        size={compact ? 'sm' : 'md'}
        iconOnly={compact}
      />
      <TradeButton
        side="SELL"
        onClick={() => openOrderModal(symbol, 'SELL')}
        size={compact ? 'sm' : 'md'}
        iconOnly={compact}
      />
    </div>
  );
};
