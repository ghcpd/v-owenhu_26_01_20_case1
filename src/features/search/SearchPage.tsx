import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useMarketStore } from '@store/useMarketStore';
import { PriceIndicator } from '@components/PriceIndicator';
import { Sparkline } from '@components/Sparkline';
import { useDebounce } from '@hooks/useDebounce';

const sectors = ['All', 'Technology', 'Energy', 'Finance', 'Healthcare'] as const;
const exchanges = ['All', 'NASDAQ', 'NYSE'] as const;
const sorts = ['High to Low Price', 'Volatility'] as const;

export const SearchPage = () => {
  const stocks = useMarketStore(state => state.stocks);
  const [params, setParams] = useSearchParams();
  const [sector, setSector] = useState<(typeof sectors)[number]>('All');
  const [exchange, setExchange] = useState<(typeof exchanges)[number]>('All');
  const [sort, setSort] = useState<(typeof sorts)[number]>('High to Low Price');
  const query = params.get('q') ?? '';
  const debounced = useDebounce(query, 120);

  const filtered = useMemo(() => {
    const base = stocks.filter(s => {
      const matchesQuery = !debounced || s.symbol.toLowerCase().includes(debounced.toLowerCase()) || s.name.toLowerCase().includes(debounced.toLowerCase());
      const matchesSector = sector === 'All' || s.sector === sector;
      const matchesExchange = exchange === 'All' || s.exchange === exchange;
      return matchesQuery && matchesSector && matchesExchange;
    });
    const sorted = [...base].sort((a, b) => {
      if (sort === 'High to Low Price') return b.price - a.price;
      return b.volatility - a.volatility;
    });
    return sorted;
  }, [debounced, sector, exchange, sort, stocks]);

  const highlight = (text: string) => {
    if (!debounced) return text;
    const regex = new RegExp(`(${debounced})`, 'ig');
    return text.replace(regex, '<mark class="bg-amber-400/40 text-white">$1</mark>');
  };

  const updateQuery = (value: string) => {
    setParams(prev => {
      const next = new URLSearchParams(prev);
      if (value) next.set('q', value);
      else next.delete('q');
      return next;
    });
  };

  return (
    <div className="container mb-16 mt-6 grid gap-4">
      <div className="card flex flex-wrap items-center gap-3">
        <input
          className="input w-full max-w-sm"
          placeholder="Search tickers..."
          value={query}
          onChange={e => updateQuery(e.target.value)}
        />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <select className="input" value={sector} onChange={e => setSector(e.target.value as (typeof sectors)[number])}>
            {sectors.map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="input" value={exchange} onChange={e => setExchange(e.target.value as (typeof exchanges)[number])}>
            {exchanges.map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="input" value={sort} onChange={e => setSort(e.target.value as (typeof sorts)[number])}>
            {sorts.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="grid gap-3">
        {filtered.map(stock => (
          <div key={stock.symbol} className="card flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-3 text-lg font-semibold" dangerouslySetInnerHTML={{ __html: highlight(`${stock.symbol} · ${stock.name}`) }} />
              <div className="text-xs uppercase text-slate-400">{stock.sector} · {stock.exchange}</div>
              <div className="mt-1 text-sm text-slate-300">Volatility: {(stock.volatility * 100).toFixed(1)}%</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <PriceIndicator price={stock.price} change={stock.change24h} />
              <Sparkline values={stock.history.map(h => h.close)} width={140} height={44} color={stock.change24h >= 0 ? '#22c55e' : '#f87171'} />
              <Link to={`/stock/${stock.symbol}`} className="btn w-full lg:w-auto">View</Link>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card text-center text-sm text-slate-400">No matches. Try another ticker.</div>
        )}
      </div>
    </div>
  );
};
