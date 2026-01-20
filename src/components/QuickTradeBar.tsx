import { useEffect, useState } from 'react';
import { TradeSide } from '@data/types';
import { usePortfolioStore } from '@store/usePortfolioStore';
import { OrderModal } from './OrderModal';
import { cn } from '../utils/cn';

interface QuickTradeBarProps {
  symbol: string;
  trigger?: { side: TradeSide; nonce: number };
}

export const QuickTradeBar = ({ symbol, trigger }: QuickTradeBarProps) => {
  const placeOrder = usePortfolioStore(state => state.placeOrder);
  const buyingPower = usePortfolioStore(state => state.buyingPower);
  const [side, setSide] = useState<TradeSide>('BUY');
  const [open, setOpen] = useState(false);

  // Open modal when header buttons request it
  useEffect(() => {
    if (trigger) {
      setSide(trigger.side);
      setOpen(true);
    }
  }, [trigger]);

  const handleSubmit = (payload: { price: number; size: number; side: TradeSide; note?: string }) => {
    placeOrder({ symbol, ...payload });
    setOpen(false);
  };

  return (
    <div className="fixed bottom-16 right-6 z-30 flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900 px-4 py-3 shadow-depth">
      <div className="text-xs text-slate-400">Buying power: ${buyingPower.toLocaleString()}</div>
      <div className="flex items-center gap-2">
        <button
          className={cn('btn h-9 px-4', side === 'BUY' && 'bg-gain/20 text-gain border-gain/40')}
          onClick={() => { setSide('BUY'); setOpen(true); }}
        >
          Buy
        </button>
        <button
          className={cn('btn h-9 px-4', side === 'SELL' && 'bg-loss/20 text-loss border-loss/40')}
          onClick={() => { setSide('SELL'); setOpen(true); }}
        >
          Sell
        </button>
      </div>
      <OrderModal open={open} symbol={symbol} side={side} onClose={() => setOpen(false)} onSubmit={handleSubmit} />
    </div>
  );
};
