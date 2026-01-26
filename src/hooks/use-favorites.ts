
"use client";

import { useState } from 'react';
import type { Favorite, MediaItem } from '@/lib/types';

export function useFavorites(mediaItem: MediaItem | null = null) {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleFavorite = async () => {
    // This feature will be implemented later.
  };

  return { favorites, isFavorite, toggleFavorite, loading };
}
