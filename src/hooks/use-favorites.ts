
"use client";

import { useState } from 'react';
import type { Favorite, MediaItem } from '@/lib/types';

export function useFavorites(mediaItem: MediaItem | null = null) {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleFavorite = async () => {
    console.log("Authentication has been removed. Cannot toggle favorite.");
  };

  return { favorites, isFavorite, toggleFavorite, loading };
}
