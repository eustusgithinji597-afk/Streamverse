"use client";

import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useApp } from '@/context/app-context';
import type { WatchHistoryItem } from '@/lib/types';

export function useWatchHistory() {
  const { user } = useApp();
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setHistory([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "users", user.uid, "history"),
      orderBy("watchedAt", "desc"),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WatchHistoryItem));
        setHistory(items);
        setLoading(false);
      },
      (error) => {
        console.error('Watch history subscription error:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  return { history, loading };
}
