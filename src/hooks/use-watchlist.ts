'use client';

import { useEffect, useState } from 'react';

import {
  collection,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';

import { db } from '@/lib/firebase';
import { useApp } from '@/context/app-context';

import {
  addWatchlist,
  removeWatchlist,
} from '@/lib/firestore';

import type {
  MediaItem,
  WatchlistItem,
} from '@/lib/types';

import { useToast } from './use-toast';

export function useWatchlist(
  mediaItem: MediaItem | null = null
) {
  const { user } = useApp();
  const { toast } = useToast();

  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Reset state on auth/media change
    setLoading(true);
    setError(null);

    // No authenticated user
    if (!user?.uid) {
      setWatchlist([]);
      setInWatchlist(false);
      setLoading(false);
      return;
    }

    if (!db) {
      setWatchlist([]);
      setInWatchlist(false);
      setLoading(false);
      setError('Firebase is not configured.');
      return;
    }

    const watchlistRef = collection(
      db,
      'users',
      user.uid,
      'watchlist'
    );

    const watchlistQuery = query(
      watchlistRef,
      orderBy('addedAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      watchlistQuery,

      // Success callback
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as WatchlistItem[];

        setWatchlist(items);

        // Check if current media item exists in watchlist
        if (mediaItem?.id) {
          const exists = items.some(
            (item) =>
              String(item.id) === String(mediaItem.id)
          );

          setInWatchlist(exists);
        } else {
          setInWatchlist(false);
        }

        setLoading(false);
      },

      // Error callback
      (firebaseError) => {
        console.error(
          'Watchlist subscription error:',
          firebaseError
        );

        setError(
          'Failed to load watchlist.'
        );

        setWatchlist([]);
        setInWatchlist(false);
        setLoading(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [user?.uid, mediaItem?.id]);

  const toggleWatchlist = async () => {
    // Require authentication
    if (!user?.uid) {
      toast({
        title: 'Please login',
        description:
          'You need to be logged in to manage your watchlist.',
        variant: 'destructive',
      });

      return;
    }

    // Require media item
    if (!mediaItem) {
      toast({
        title: 'No media selected',
        description:
          'Unable to update watchlist.',
        variant: 'destructive',
      });

      return;
    }

    try {
      if (inWatchlist) {
        await removeWatchlist(
          user.uid,
          mediaItem.id
        );

        toast({
          title: 'Removed from watchlist',
        });
      } else {
        await addWatchlist(
          user.uid,
          mediaItem
        );

        toast({
          title: 'Added to watchlist',
        });
      }
    } catch (firebaseError) {
      console.error(
        'Toggle watchlist error:',
        firebaseError
      );

      toast({
        title: 'Error',
        description:
          'Could not update watchlist.',
        variant: 'destructive',
      });
    }
  };

  return {
    watchlist,
    inWatchlist,
    toggleWatchlist,
    loading,
    error,
  };
}
