'use client';

import { useEffect, useState } from 'react';

import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';

import { db } from '@/lib/firebase';
import { useApp } from '@/context/app-context';

import type { WatchHistoryItem } from '@/lib/types';

export function useWatchHistory() {
  const { user } = useApp();

  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Reset state when auth changes
    setLoading(true);
    setError(null);

    // No authenticated user
    if (!user?.uid) {
      setHistory([]);
      setLoading(false);
      return;
    }

    if (!db) {
      setHistory([]);
      setLoading(false);
      setError('Firebase is not configured.');
      return;
    }

    const historyRef = collection(
      db,
      'users',
      user.uid,
      'history'
    );

    const historyQuery = query(
      historyRef,
      orderBy('watchedAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      historyQuery,

      // Success callback
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as WatchHistoryItem[];

        setHistory(items);
        setLoading(false);
      },

      // Error callback
      (firebaseError) => {
        console.error(
          'Watch history subscription error:',
          firebaseError
        );

        setError(
          'Failed to load watch history.'
        );

        setHistory([]);
        setLoading(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [user?.uid]);

  return {
    history,
    loading,
    error,
  };
}
