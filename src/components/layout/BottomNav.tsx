import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Search, BarChart3, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export const BottomNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Market' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/stock/AAPL', icon: BarChart3, label: 'Trade' },
    { path: '/portfolio/alex_trader', icon: User, label: 'Portfolio' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/search') return location.pathname.startsWith('/search');
    if (path.startsWith('/stock')) return location.pathname.startsWith('/stock');
    if (path.startsWith('/portfolio')) return location.pathname.startsWith('/portfolio');
    return false;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background border-t border-border">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full gap-1 transition-colors',
                active ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
