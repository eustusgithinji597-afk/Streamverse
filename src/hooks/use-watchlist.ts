"use client";

import { useState, useEffect, useCallback } from "react";
import type { MediaItem, WatchlistItem } from "@/lib/types";

const STORAGE_KEY = "streamverse_watchlist";

function getWatchlist(): WatchlistItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveWatchlist(list: WatchlistItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function useWatchlist(mediaItem: MediaItem | null = null) {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const list = getWatchlist();
    setWatchlist(list);
    if (mediaItem?.id) {
      setInWatchlist(list.some((item) => String(item.id) === String(mediaItem.id)));
    }
    setLoading(false);
  }, [mediaItem?.id]);

  const toggleWatchlist = useCallback(() => {
    if (!mediaItem) return;
    const list = getWatchlist();
    const exists = list.some((item) => String(item.id) === String(mediaItem.id));

    let updated: WatchlistItem[];
    if (exists) {
      updated = list.filter((item) => String(item.id) !== String(mediaItem.id));
    } else {
      updated = [
        { id: mediaItem.id, mediaItem, mediaType: (mediaItem as any).media_type || "movie", addedAt: new Date().toISOString() },
        ...list,
      ];
    }

    saveWatchlist(updated);
    setWatchlist(updated);
    setInWatchlist(!exists);
  }, [mediaItem?.id]);

  return { watchlist, inWatchlist, toggleWatchlist, loading };
}
