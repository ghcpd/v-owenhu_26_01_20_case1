import { useEffect, useMemo, useRef, useState } from 'react';
import { useMarketStore } from '@store/useMarketStore';
import { StockCard } from '@components/StockCard';
import { useLivePrices } from '@hooks/useLivePrices';

const tabs = ['All Markets', 'Watchlist', 'Top Gainers'] as const;

type Tab = (typeof tabs)[number];

export const MarketDashboard = () => {
  useLivePrices();
  const stocks = useMarketStore(state => state.stocks);
  const watchlist = useMarketStore(state => state.watchlist);
  const [tab, setTab] = useState<Tab>('All Markets');
  const [limit, setLimit] = useState(8);
  const sentinel = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (tab === 'Watchlist') return stocks.filter(s => watchlist.has(s.symbol));
    if (tab === 'Top Gainers') return [...stocks].sort((a, b) => b.change24h - a.change24h).slice(0, 15);
    return stocks;
  }, [tab, stocks, watchlist]);

  useEffect(() => {
    setLimit(8);
  }, [tab]);

  useEffect(() => {
    const node = sentinel.current;
    if (!node) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setLimit(l => Math.min(filtered.length, l + 4));
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [filtered.length]);

  return (
    <div className="container mb-24 mt-6 grid gap-4">
      <div className="flex items-center gap-2">
        {tabs.map(t => (
          <button
            key={t}
            className={`tab ${tab === t ? 'tab-active' : 'text-slate-400'}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.slice(0, limit).map(stock => (
          <StockCard key={stock.symbol} stock={stock} />
        ))}
      </div>
      <div ref={sentinel} className="h-10" />
    </div>
  );
};
