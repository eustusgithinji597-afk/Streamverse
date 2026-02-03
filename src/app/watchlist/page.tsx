'use client';

import { useApp } from '@/context/app-context';
import { useWatchlist } from '@/hooks/use-watchlist';
import { MovieCard } from '@/components/movie/movie-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function WatchlistPage() {
  const { user, loading: authLoading } = useApp();
  const { watchlist, loading: listLoading } = useWatchlist();

  const loading = authLoading || listLoading;

  return (
    <div className="container max-w-screen-2xl py-8">
      <h1 className="mb-8 text-3xl font-bold">My Watchlist</h1>
      {loading ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] w-full rounded-lg" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-3/6" />
            </div>
          ))}
        </div>
      ) : !user ? (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">Please log in</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            You need to be logged in to see your watchlist.
          </p>
          <Button asChild className="mt-6">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      ) : watchlist.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {watchlist.map((item) => (
            <MovieCard key={item.id} item={item.mediaItem} mediaType={item.mediaType} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">Your watchlist is empty</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Add movies and TV shows you want to watch later.
          </p>
        </div>
      )}
    </div>
  );
}
