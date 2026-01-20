import { useMemo } from 'react';
import { useMarketStore } from '@store/useMarketStore';
import { Sparkline } from './Sparkline';
import { PriceIndicator } from './PriceIndicator';

export const TickerTape = () => {
  const stocks = useMarketStore(state => state.stocks);
  const movers = useMemo(() => [...stocks].sort((a, b) => b.change24h - a.change24h).slice(0, 8), [stocks]);

  return (
    <div className="flex items-center gap-6 overflow-hidden">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
        <span className="live-dot" /> Live Tape
      </div>
      <div className="flex animate-[ticker_30s_linear_infinite] gap-8" style={{ minWidth: '1600px' }}>
        {movers.map(stock => (
          <div key={stock.symbol} className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 shadow-sm">
            <div>
              <div className="text-sm font-semibold">{stock.symbol}</div>
              <PriceIndicator price={stock.price} change={stock.change24h} />
            </div>
            <Sparkline values={stock.history.map(h => h.close)} width={90} height={28} color={stock.change24h >= 0 ? '#22c55e' : '#f87171'} />
          </div>
        ))}
      </div>
    </div>
  );
};
