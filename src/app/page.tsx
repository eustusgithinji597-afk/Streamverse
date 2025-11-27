import { HeroSection } from "@/components/movie/hero-section";
import { MovieCarousel } from "@/components/movie/movie-carousel";
import {
  getPopularMovies,
  getTopRatedMovies,
  getTrending,
  getPopularTvShows,
} from "@/lib/tmdb";
import type { Movie } from "@/lib/types";

export default async function Home() {
  // Fetch all data in parallel for performance
  const [trendingMovies, popularMovies, topRatedMovies, popularTvShows] =
    await Promise.all([
      getTrending("movie", "week"),
      getPopularMovies(),
      getTopRatedMovies(),
      getPopularTvShows(),
    ]);

  const heroMovie = trendingMovies.results[0] as Movie | undefined;

  return (
    <div className="flex flex-col">
      {heroMovie && <HeroSection item={heroMovie} mediaType="movie" />}
      <div className="container max-w-screen-2xl space-y-8">
        <MovieCarousel
          title="Trending Movies"
          items={trendingMovies.results}
          mediaType="movie"
        />
        <MovieCarousel
          title="Popular Movies"
          items={popularMovies.results}
          mediaType="movie"
        />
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
