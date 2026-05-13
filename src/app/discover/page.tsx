'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { discoverMedia } from '@/lib/tmdb';
import type { Movie, TVShow } from '@/lib/types';
import { MovieCard } from '@/components/movie/movie-card';
import { Skeleton } from '@/components/ui/skeleton';

function DiscoverResults() {
  const searchParams = useSearchParams();
  const [results, setResults] = useState<(Movie | TVShow)[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('Discover');
  const mediaType = (searchParams.get('media_type') as 'movie' | 'tv' | 'all') || 'all';

  useEffect(() => {
    const fetchDiscover = async () => {
      setLoading(true);
      const genres = searchParams.get('genres');
      const year = searchParams.get('year');
      const rating = searchParams.get('rating');
      const country = searchParams.get('country');
      const sortBy = searchParams.get('sort_by');

      let pageTitle = 'Discover Results';
      if (mediaType !== 'all') {
          pageTitle = `Discover ${mediaType === 'movie' ? 'Movies' : 'TV Shows'}`;
      }
      setTitle(pageTitle);

      const filters: Record<string, string | undefined> = {};
      if (genres) filters.with_genres = genres;
      if (mediaType === 'tv' && year) filters.first_air_date_year = year;
      if (mediaType === 'movie' && year) filters.primary_release_year = year;
      if (rating) filters['vote_average.gte'] = rating;
      filters.sort_by = sortBy || 'popularity.desc';
      if (country && country !== 'any') filters.with_origin_country = country;

      const data = await discoverMedia(mediaType, filters);
      setResults(data.results);
      setLoading(false);
    };

    fetchDiscover();
  }, [searchParams, mediaType]);

  return (
    <div className="container max-w-screen-2xl py-8">
      <h1 className="mb-8 text-3xl font-bold">{title}</h1>
      {loading ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] w-full rounded-lg" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-3/6" />
            </div>
          ))}
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {results.map((item) => (
            <MovieCard key={item.id} item={item} mediaType={mediaType} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">No results found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Try adjusting your filters to find movies and TV shows.
          </p>
        </div>
      )}
    </div>
  );
}

export default function DiscoverPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DiscoverResults />
    </Suspense>
  );
}
