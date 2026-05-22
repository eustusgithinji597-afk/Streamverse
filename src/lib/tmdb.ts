
import type {
  PaginatedResponse,
  Movie,
  TVShow,
  MovieDetails,
  TVShowDetails,
  MediaItem,
  Genre,
} from "./types";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

export const isTmdbConfigured =
  Boolean(API_KEY) && API_KEY !== "YOUR_TMDB_API_KEY_HERE";

function getTmdbApiKey() {
  return isTmdbConfigured ? API_KEY : null;
}

type NextFetchOptions = RequestInit & {
  next?: {
    revalidate?: number;
  };
};

async function fetchFromTmdb<T>(
  endpoint: string,
  params: Record<string, string> = {},
  revalidate = 3600
): Promise<T> {
  const apiKey = getTmdbApiKey();

  if (!apiKey) {
    console.warn(
      "TMDB API key is not defined. Returning empty data. Please set NEXT_PUBLIC_TMDB_API_KEY in your environment."
    );
    // Return a default structure that matches the expected response shape to avoid breaking the app
    return { page: 1, results: [], total_pages: 1, total_results: 0 } as unknown as T;
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append("api_key", apiKey);
  Object.entries(params).forEach(([key, value]) => {
    if (value) url.searchParams.append(key, value)
  });

  try {
    const fetchOptions: NextFetchOptions = { next: { revalidate } };
    const response = await fetch(url.toString(), fetchOptions);

    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch {
        errorData = { status_message: response.statusText };
      }

      console.error("TMDB API Error:", errorData);
      throw new Error(
        `TMDB API error: ${
          errorData.status_message || `status: ${response.status}`
        }`
      );
    }

    const data = await response.json();
    return data as T;
  } catch (error) {
    console.error("Error fetching from TMDB:", error);
    throw error;
  }
}

export async function getTrending(
  mediaType: "all" | "movie" | "tv" = "all",
  timeWindow: "day" | "week" = "week"
): Promise<PaginatedResponse<Movie | TVShow>> {
  return fetchFromTmdb(`/trending/${mediaType}/${timeWindow}`);
}

export async function getPopularMovies(): Promise<PaginatedResponse<Movie>> {
  return fetchFromTmdb("/movie/popular");
}

export async function getTopRatedMovies(): Promise<PaginatedResponse<Movie>> {
  return fetchFromTmdb("/movie/top_rated");
}

export async function getPopularTvShows(): Promise<PaginatedResponse<TVShow>> {
  return fetchFromTmdb("/tv/popular");
}

export async function getMovieDetails(id: string): Promise<MovieDetails> {
  return fetchFromTmdb(`/movie/${id}`, {
    append_to_response: 'videos,watch/providers'
  });
}

export async function getTvShowDetails(id: string): Promise<TVShowDetails> {
  return fetchFromTmdb(`/tv/${id}`, {
    append_to_response: 'videos,watch/providers'
  });
}

export async function searchMoviesAndTv(
  query: string,
  limit?: number
): Promise<PaginatedResponse<Movie | TVShow>> {
  const data = await fetchFromTmdb<PaginatedResponse<MediaItem>>(
    "/search/multi",
    { query },
    43200 // 12 hours
  );

  let filteredResults = data.results.filter(
    (item): item is Movie | TVShow => (item.media_type === "movie" || item.media_type === "tv") && item.poster_path !== null
  );

  if (limit) {
    filteredResults = filteredResults.slice(0, limit);
  }

  return {
    ...data,
    results: filteredResults,
  };
}

export async function getGenres(mediaType: 'movie' | 'tv'): Promise<{ genres: Genre[] }> {
    return fetchFromTmdb(`/genre/${mediaType}/list`, {}, 86400); // 24 hours
}

export async function discoverMedia(
  mediaType: "movie" | "tv" | "all",
  filters: Record<string, string | number | undefined>
): Promise<PaginatedResponse<Movie | TVShow>> {
  const endpoint = mediaType === 'all' ? '/discover/movie' : `/discover/${mediaType}`;
  
  const formattedFilters: Record<string, string> = {};
  for (const key in filters) {
    if (filters[key] !== undefined) {
      formattedFilters[key] = String(filters[key]);
    }
  }

  if (mediaType === 'all') {
    const movieFilters = { ...formattedFilters };
    const tvFilters = { ...formattedFilters };

    if (formattedFilters.year) {
      movieFilters.primary_release_year = formattedFilters.year;
      tvFilters.first_air_date_year = formattedFilters.year;
      delete movieFilters.year;
      delete tvFilters.year;
    }

    const [movies, tvShows] = await Promise.all([
      fetchFromTmdb<PaginatedResponse<Movie>>('/discover/movie', movieFilters),
      fetchFromTmdb<PaginatedResponse<TVShow>>('/discover/tv', tvFilters),
    ]);

    const movieResults = movies.results.map((movie) => ({
      ...movie,
      media_type: 'movie' as const,
    }));

    const tvResults = tvShows.results.map((show) => ({
      ...show,
      media_type: 'tv' as const,
    }));

    const combinedResults = [...movieResults, ...tvResults].sort((a, b) => b.popularity - a.popularity);

    return {
      page: 1,
      results: combinedResults,
      total_pages: Math.max(movies.total_pages, tvShows.total_pages),
      total_results: movies.total_results + tvShows.total_results,
    };
  }
  
  return fetchFromTmdb(endpoint, formattedFilters);
}
