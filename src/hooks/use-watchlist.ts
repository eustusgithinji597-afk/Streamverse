
"use client";

import { useState } from 'react';
import type { WatchlistItem, MediaItem } from '@/lib/types';

export function useWatchlist(mediaItem: MediaItem | null = null) {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleWatchlist = async () => {
    console.log("Authentication has been removed. Cannot toggle watchlist.");
  };

  return { watchlist, inWatchlist, toggleWatchlist, loading };
}
