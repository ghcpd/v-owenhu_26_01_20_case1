import { useState, useEffect, useCallback, useRef } from 'react';

interface UseInfiniteScrollOptions {
  threshold?: number;
  initialPage?: number;
  pageSize?: number;
}

interface UseInfiniteScrollResult<T> {
  items: T[];
  loading: boolean;
  hasMore: boolean;
  loadMore: () => void;
  reset: () => void;
}

/**
 * Custom hook for implementing infinite scroll functionality
 * Progressively loads items as the user scrolls
 */
export function useInfiniteScroll<T>(
  allItems: T[],
  options: UseInfiniteScrollOptions = {}
): UseInfiniteScrollResult<T> {
  const { threshold = 0.8, initialPage = 1, pageSize = 10 } = options;
  
  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);
  const loadingRef = useRef(false);

  const totalPages = Math.ceil(allItems.length / pageSize);
  const hasMore = page < totalPages;
  
  const items = allItems.slice(0, page * pageSize);

  const loadMore = useCallback(() => {
    if (loadingRef.current || !hasMore) return;
    
    loadingRef.current = true;
    setLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      setPage((prev) => prev + 1);
      setLoading(false);
      loadingRef.current = false;
    }, 300);
  }, [hasMore]);

  const reset = useCallback(() => {
    setPage(initialPage);
    setLoading(false);
    loadingRef.current = false;
  }, [initialPage]);

  // Reset when allItems changes (e.g., filters applied)
  useEffect(() => {
    reset();
  }, [allItems.length, reset]);

  // Set up scroll listener for automatic loading
  useEffect(() => {
    const handleScroll = () => {
      if (loading || !hasMore) return;

      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollTop + windowHeight >= documentHeight * threshold) {
        loadMore();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading, hasMore, threshold, loadMore]);

  return {
    items,
    loading,
    hasMore,
    loadMore,
    reset,
  };
}
