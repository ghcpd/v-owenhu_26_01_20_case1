import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';
import { OrderModal } from '@/components/trade/OrderModal';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useStockTicker } from '@/hooks/useStockTicker';

export const Layout: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  // Start the stock ticker simulation
  useStockTicker();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="pb-20 md:pb-8">
        <Outlet />
      </main>

      <BottomNav />
      <OrderModal />

      {/* Back to Top Button - Desktop Only */}
      <Button
        variant="secondary"
        size="icon"
        onClick={scrollToTop}
        className={cn(
          'fixed bottom-8 right-8 z-40 hidden md:flex shadow-lg transition-all duration-300',
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        )}
      >
        <ArrowUp className="h-5 w-5" />
      </Button>
    </div>
  );
};
