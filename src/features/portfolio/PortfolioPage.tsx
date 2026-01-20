import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { users } from '@data/users';
import { TradeOrder, UserProfile } from '@data/types';
import { usePortfolioStore } from '@store/usePortfolioStore';
import { cn } from '../../utils/cn';

const tabs = ['Current Holdings', 'Trade History', 'Watchlists', 'Performance Analytics'] as const;
type Tab = (typeof tabs)[number];

export const PortfolioPage = () => {
  const { username = '' } = useParams();
  const storeProfile = usePortfolioStore(state => state);
  const [tab, setTab] = useState<Tab>('Current Holdings');
  const profile: UserProfile | undefined = username === storeProfile.username ? storeProfile : users.find(u => u.username === username);

  if (!profile) return <div className="container py-8 text-slate-300">Profile not found.</div>;

  const renderTrades = (trades: TradeOrder[]) => (
    <div className="space-y-3">
      {trades.map(trade => (
        <div key={trade.id} className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
          <div className="flex flex-wrap items-center justify-between text-sm">
            <div className="flex items-center gap-3">
              <span className="badge">{trade.side}</span>
              <span className="font-semibold text-white">{trade.symbol}</span>
              <span className="text-slate-400">{trade.size} @ ${trade.price.toFixed(2)}</span>
            </div>
            <span className="text-xs uppercase text-slate-400">{trade.status}</span>
          </div>
          <div className="mt-2 grid gap-1 text-xs text-slate-300">
            {trade.fills.map(fill => (
              <div key={fill.id} className="flex items-center justify-between">
                <span>Fill {fill.qty} @ ${fill.price.toFixed(2)}</span>
                <time>{new Date(fill.timestamp).toLocaleString()}</time>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="container mb-16 mt-6 grid gap-4">
      <div className="card flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase text-slate-400">Investor Status</p>
          <h1 className="text-2xl font-bold">{profile.name}</h1>
          <p className="text-sm text-slate-400">{profile.investorStatus}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm lg:grid-cols-4">
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <p className="text-xs text-slate-400">Equity</p>
            <p className="text-xl font-semibold text-white">${profile.equity.toLocaleString()}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <p className="text-xs text-slate-400">Daily P&L</p>
            <p className={cn('text-xl font-semibold', profile.dailyPnL >= 0 ? 'text-gain' : 'text-loss')}>
              {profile.dailyPnL >= 0 ? '+' : ''}${profile.dailyPnL.toLocaleString()}
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <p className="text-xs text-slate-400">Buying Power</p>
            <p className="text-xl font-semibold text-white">${profile.buyingPower.toLocaleString()}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <p className="text-xs text-slate-400">Win Rate</p>
            <p className="text-xl font-semibold text-white">{(profile.winRate * 100).toFixed(1)}%</p>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        {tabs.map(t => (
          <button key={t} className={`tab ${tab === t ? 'tab-active' : 'text-slate-400'}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      {tab === 'Current Holdings' && (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-xs uppercase text-slate-400">
              <tr>
                <th className="py-2">Symbol</th>
                <th>Shares</th>
                <th>Avg Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {profile.holdings.map(h => (
                <tr key={h.symbol}>
                  <td className="py-3 font-semibold text-white">{h.symbol}</td>
                  <td>{h.shares}</td>
                  <td>${h.avgCost.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === 'Trade History' && <div className="card">{renderTrades(profile.trades)}</div>}
      {tab === 'Watchlists' && (
        <div className="card space-y-2 text-sm">
          {profile.watchlist.map(w => (
            <div key={w.symbol} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2">
              <span className="font-semibold text-white">{w.symbol}</span>
              <span className="text-xs text-slate-400">Pinned</span>
            </div>
          ))}
        </div>
      )}
      {tab === 'Performance Analytics' && (
        <div className="card grid gap-3 text-sm text-slate-300 lg:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs uppercase text-slate-400">Trade Density</p>
            <p className="text-2xl font-semibold text-white">{profile.totalTrades} trades</p>
            <p className="mt-2 text-slate-400">Win rate steady at {(profile.winRate * 100).toFixed(1)}% with growing risk-adjusted returns.</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs uppercase text-slate-400">Equity Curve (mock)</p>
            <div className="mt-3 h-32 rounded-lg bg-gradient-to-r from-gain/20 via-slate-800 to-slate-900"></div>
          </div>
        </div>
      )}
    </div>
  );
};
