import { useEffect } from 'react';
import { useMarketStore } from '@store/useMarketStore';

export const useLivePrices = () => {
  const startStreaming = useMarketStore(state => state.startStreaming);
  useEffect(() => {
    startStreaming();
  }, [startStreaming]);
};
