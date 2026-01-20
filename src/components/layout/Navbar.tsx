import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, User, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchBar } from '@/components/search/SearchBar';
import { TickerTape } from './TickerTape';
import { cn } from '@/lib/utils';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Markets' },
    { path: '/portfolio/alex_trader', label: 'Portfolio' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      {/* Ticker Tape */}
      <TickerTape />

      {/* Main Navbar */}
      <nav className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <TrendingUp className="h-6 w-6 text-success" />
          <span className="font-bold text-lg hidden sm:inline">StockPulse</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-foreground',
                isActive(link.path) ? 'text-foreground' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Search Bar */}
        <div className={cn(
          'flex-1 max-w-md transition-all',
          searchExpanded ? 'flex' : 'hidden md:flex'
        )}>
          <SearchBar
            className="w-full"
            expanded={searchExpanded}
            onExpand={() => setSearchExpanded(true)}
            onCollapse={() => setSearchExpanded(false)}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Toggle */}
          {!searchExpanded && (
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchExpanded(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          {searchExpanded && (
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchExpanded(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          )}

          {/* Profile */}
          <Link to="/portfolio/alex_trader">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User className="h-5 w-5" />
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  isActive(link.path)
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
