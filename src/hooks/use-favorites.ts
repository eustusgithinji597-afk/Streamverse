"use client";

import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useApp } from '@/context/app-context';
import { addFavorite, removeFavorite } from '@/lib/firestore';
import type { Favorite, MediaItem } from '@/lib/types';
import { useToast } from './use-toast';

export function useFavorites(mediaItem: MediaItem | null = null) {
  const { user } = useApp();
  const { toast } = useToast();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setFavorites([]);
      setLoading(false);
      return;
    }

    if (!db) {
      setFavorites([]);
      setIsFavorite(false);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "users", user.uid, "favorites"),
      orderBy("addedAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const favs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Favorite));
        setFavorites(favs);

        if (mediaItem) {
          setIsFavorite(favs.some(f => String(f.id) === String(mediaItem.id)));
        }
        setLoading(false);
      },
      (error) => {
        console.error('Favorites subscription error:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user?.uid, mediaItem?.id]);

  const toggleFavorite = async () => {
    if (!user) {
      toast({
        title: "Please login",
        description: "You need to be logged in to save favorites.",
        variant: "destructive"
      });
      return;
    }

    if (!mediaItem) return;

    try {
      if (isFavorite) {
        await removeFavorite(user.uid, mediaItem.id);
        toast({ title: "Removed from favorites" });
      } else {
        await addFavorite(user.uid, mediaItem);
        toast({ title: "Added to favorites" });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not update favorites.",
        variant: "destructive"
      });
    }
  };

  return { favorites, isFavorite, toggleFavorite, loading };
}
