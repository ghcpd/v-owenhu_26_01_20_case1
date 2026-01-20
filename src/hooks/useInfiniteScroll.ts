import { useEffect, useState, useCallback } from 'react';

export function useInfiniteScroll(
  hasMore: boolean,
  isLoading: boolean,
  onLoadMore: () => void
) {
  const [isFetching, setIsFetching] = useState(false);

  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop >=
      document.documentElement.offsetHeight - 200
    ) {
      if (hasMore && !isLoading && !isFetching) {
        setIsFetching(true);
      }
    }
  }, [hasMore, isLoading, isFetching]);

  useEffect(() => {
    if (isFetching && hasMore && !isLoading) {
      onLoadMore();
      setIsFetching(false);
    }
  }, [isFetching, hasMore, isLoading, onLoadMore]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { isFetching };
}
