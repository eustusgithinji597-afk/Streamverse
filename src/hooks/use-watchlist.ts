
"use client";

import { useState, useEffect, useCallback } from 'react';
import { getWatchlist, toggleWatchlist as toggleWatchlistDb } from '@/lib/firestore';
import type { WatchlistItem, MediaItem } from '@/lib/types';
import { useApp } from '@/context/app-context';

export function useWatchlist(mediaItem: MediaItem | null = null) {
  const { user } = useApp();
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  // Effect to get all watchlist items for the current user
  useEffect(() => {
    if (user?.uid) {
      setLoading(true);
      const unsubscribe = getWatchlist(user.uid, (items) => {
        setWatchlist(items);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      setWatchlist([]);
      setLoading(false);
    }
  }, [user?.uid]);

  // Effect to check if the *specific* mediaItem is in the watchlist
  useEffect(() => {
    if (mediaItem) {
      setInWatchlist(watchlist.some(item => item.id === String(mediaItem.id)));
    }
  }, [watchlist, mediaItem]);

  const toggleWatchlist = useCallback(async () => {
    if (!user || !mediaItem) return;

    // Optimistically update the UI
    const currentlyInWatchlist = watchlist.some(item => item.id === String(mediaItem.id));
    setInWatchlist(!currentlyInWatchlist);

    try {
      await toggleWatchlistDb(user.uid, mediaItem);
    } catch (error) {
      // Revert optimistic update on error
      setInWatchlist(currentlyInWatchlist);
      console.error("Failed to toggle watchlist:", error);
      // Optionally show a toast notification for the error
    }
  }, [user, mediaItem, watchlist]);

  return { watchlist, inWatchlist, toggleWatchlist, loading };
}
