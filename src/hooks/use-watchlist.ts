"use client";

import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useApp } from '@/context/app-context';
import { addWatchlist, removeWatchlist } from '@/lib/firestore';
import type { WatchlistItem, MediaItem } from '@/lib/types';
import { useToast } from './use-toast';

export function useWatchlist(mediaItem: MediaItem | null = null) {
  const { user } = useApp();
  const { toast } = useToast();
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setWatchlist([]);
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, "users", user.uid, "watchlist"),
      orderBy("addedAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WatchlistItem));
        setWatchlist(items);

        if (mediaItem) {
          setInWatchlist(items.some(i => String(i.id) === String(mediaItem.id)));
        }
        setLoading(false);
      },
      (error) => {
        console.error('Watchlist subscription error:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user?.uid, mediaItem?.id]);

  const toggleWatchlist = async () => {
    if (!user) {
      toast({
        title: "Please login",
        description: "You need to be logged in to manage your watchlist.",
        variant: "destructive"
      });
      return;
    }

    if (!mediaItem) return;

    try {
      if (inWatchlist) {
        await removeWatchlist(user.uid, mediaItem.id);
        toast({ title: "Removed from watchlist" });
      } else {
        await addWatchlist(user.uid, mediaItem);
        toast({ title: "Added to watchlist" });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not update watchlist.",
        variant: "destructive"
      });
    }
  };

  return { watchlist, inWatchlist, toggleWatchlist, loading };
}
