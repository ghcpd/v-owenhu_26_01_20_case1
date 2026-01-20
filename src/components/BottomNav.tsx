import { Home, LineChart, Search, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/cn';

const items = [
  { to: '/', label: 'Market', icon: Home },
  { to: '/stock/AAPL', label: 'Trade', icon: LineChart },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/portfolio/arielle', label: 'Portfolio', icon: User }
];

export const BottomNav = () => {
  const location = useLocation();
  return (
    <nav className="mobile-only fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800 bg-panel">
      <div className="grid grid-cols-4 text-xs text-slate-300">
        {items.map(item => {
          const active = location.pathname === item.to || location.pathname.startsWith(item.to.replace(/:\w+/, ''));
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn('flex flex-col items-center gap-1 py-2', active && 'text-white')}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
