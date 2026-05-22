
import { HeroSection } from "@/components/movie/hero-section";
import { MovieCarousel } from "@/components/movie/movie-carousel";
import { AdPlaceholder } from "@/components/movie/ad-placeholder";
import {
  getPopularMovies,
  getTopRatedMovies,
  getTrending,
  getPopularTvShows,
  isTmdbConfigured,
} from "@/lib/tmdb";
import type { Movie } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

export default async function Home() {
  // Fetch all data in parallel for performance
  const [trendingWeekly, trendingDaily, popularMovies, topRatedMovies, popularTvShows] =
    await Promise.all([
      getTrending("movie", "week"),
      getTrending("all", "day"),
      getPopularMovies(),
      getTopRatedMovies(),
      getPopularTvShows(),
    ]);

  const heroMovie = trendingWeekly.results[0] as Movie | undefined;
  
  // Check for TMDB API Key if there are no results
  const isApiKeyMissing = !isTmdbConfigured;

  if (isApiKeyMissing) {
    return (
      <div className="container max-w-screen-2xl py-8">
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>TMDB API Key Missing</AlertTitle>
          <AlertDescription>
            <p>The application is missing the API key for The Movie Database (TMDB).</p>
            <p className="mt-2">Please obtain a free API key from <a href="https://www.themoviedb.org/signup" target="_blank" rel="noopener noreferrer" className="underline font-semibold">themoviedb.org</a>, then set <strong>NEXT_PUBLIC_TMDB_API_KEY</strong> in <strong>.env.local</strong> and in your deployment environment.</p>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {heroMovie && <HeroSection item={heroMovie} mediaType="movie" />}
      <div className="container max-w-screen-2xl space-y-12 py-8">
        <MovieCarousel
          title="Trending Today"
          items={trendingDaily.results}
          mediaType="all"
        />
        
        <MovieCarousel
          title="Popular Movies"
          items={popularMovies.results}
          mediaType="movie"
        />

        <AdPlaceholder />

        <MovieCarousel
          title="Popular TV Shows"
          items={popularTvShows.results}
          mediaType="tv"
        />
        
        <MovieCarousel
          title="Top Rated Movies"
          items={topRatedMovies.results}
          mediaType="movie"
        />
      </div>
    </div>
  );
}
