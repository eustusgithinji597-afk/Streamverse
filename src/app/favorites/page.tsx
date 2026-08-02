'use client';

import { useFavorites } from '@/hooks/use-favorites';
import { MovieCard } from '@/components/movie/movie-card';
import { Skeleton } from '@/components/ui/skeleton';

export default function FavoritesPage() {
  const { favorites, loading } = useFavorites();

  return (
    <div className="container max-w-screen-2xl py-8">
      <h1 className="mb-8 text-3xl font-bold">My Favorites</h1>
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
      ) : favorites.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {favorites.map((fav) => (
            <MovieCard key={fav.id} item={fav.mediaItem} mediaType={fav.mediaType} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">No favorites yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Click the heart icon on any movie or show to save it here.
          </p>
        </div>
      )}
    </div>
  );
}
