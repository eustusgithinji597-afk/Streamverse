
"use client";

import { useState, useEffect } from 'react';
import { getWatchHistory } from '@/lib/firestore';
import type { WatchHistoryItem } from '@/lib/types';
import { useApp } from '@/context/app-context';

export function useWatchHistory() {
  const { user } = useApp();
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.uid) {
      setLoading(true);
      const unsubscribe = getWatchHistory(user.uid, (items) => {
        setHistory(items);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      setHistory([]);
      setLoading(false);
    }
  }, [user?.uid]);

  return { history, loading };
}
