
"use client";

import { useState, useEffect, useCallback } from 'react';
import { getFavorites, toggleFavorite as toggleFavoriteDb } from '@/lib/firestore';
import type { Favorite, MediaItem } from '@/lib/types';
import { useApp } from '@/context/app-context';

export function useFavorites(mediaItem: MediaItem | null = null) {
  const { user } = useApp();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  // Effect to get all favorites for the current user
  useEffect(() => {
    if (user?.uid) {
      setLoading(true);
      const unsubscribe = getFavorites(user.uid, (items) => {
        setFavorites(items);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      setFavorites([]);
      setLoading(false);
    }
  }, [user?.uid]);

  // Effect to check if the *specific* mediaItem is a favorite
  useEffect(() => {
    if (mediaItem) {
      setIsFavorite(favorites.some(fav => fav.id === String(mediaItem.id)));
    }
  }, [favorites, mediaItem]);

  const toggleFavorite = useCallback(async () => {
    if (!user || !mediaItem) return;

    // Optimistically update the UI
    const currentlyFavorite = favorites.some(fav => fav.id === String(mediaItem.id));
    setIsFavorite(!currentlyFavorite);

    try {
      await toggleFavoriteDb(user.uid, mediaItem);
    } catch (error) {
      // Revert optimistic update on error
      setIsFavorite(currentlyFavorite);
      console.error("Failed to toggle favorite:", error);
      // Optionally show a toast notification for the error
    }
  }, [user, mediaItem, favorites]);

  return { favorites, isFavorite, toggleFavorite, loading };
}
