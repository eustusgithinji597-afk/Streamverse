"use client";

import { useState, useEffect, useCallback } from "react";
import type { Favorite, MediaItem } from "@/lib/types";

const STORAGE_KEY = "streamverse_favorites";

function getFavorites(): Favorite[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favs: Favorite[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
}

export function useFavorites(mediaItem: MediaItem | null = null) {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const favs = getFavorites();
    setFavorites(favs);
    if (mediaItem) {
      setIsFavorite(favs.some((f) => String(f.id) === String(mediaItem.id)));
    }
    setLoading(false);
  }, [mediaItem?.id]);

  const toggleFavorite = useCallback(() => {
    if (!mediaItem) return;
    const favs = getFavorites();
    const exists = favs.some((f) => String(f.id) === String(mediaItem.id));

    let updated: Favorite[];
    if (exists) {
      updated = favs.filter((f) => String(f.id) !== String(mediaItem.id));
    } else {
      updated = [
        { id: mediaItem.id, mediaItem, mediaType: (mediaItem as any).media_type || "movie", addedAt: new Date().toISOString() },
        ...favs,
      ];
    }

    saveFavorites(updated);
    setFavorites(updated);
    setIsFavorite(!exists);
  }, [mediaItem?.id]);

  return { favorites, isFavorite, toggleFavorite, loading };
}
