import { cn } from '../utils/cn';

interface PriceIndicatorProps {
  price: number;
  change: number;
}

export const PriceIndicator = ({ price, change }: PriceIndicatorProps) => {
  const isUp = change >= 0;
  return (
    <div className="flex items-center gap-2">
      <span className="text-base font-semibold">${price.toFixed(2)}</span>
      <span
        className={cn(
          'rounded-full px-2 py-0.5 text-xs font-semibold',
          isUp ? 'bg-gain/10 text-gain' : 'bg-loss/10 text-loss'
        )}
      >
        {isUp ? '▲' : '▼'} {change.toFixed(2)}%
      </span>
    </div>
  );
};
