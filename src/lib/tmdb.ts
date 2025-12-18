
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

async function fetchFromTmdb<T>(
  endpoint: string,
  params: Record<string, string> = {},
  revalidate = 3600
): Promise<T> {
  if (!API_KEY || API_KEY === 'YOUR_TMDB_API_KEY_HERE') {
    console.warn(
      "TMDB API key is not defined in environment variables. Returning empty data. Please get a key from https://www.themoviedb.org/documentation/api and add it to your .env file as NEXT_PUBLIC_TMDB_API_KEY."
    );
    // Return a default structure that matches the expected response shape to avoid breaking the app
    return { page: 1, results: [], total_pages: 1, total_results: 0 } as unknown as T;
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append("api_key", API_KEY);
  Object.entries(params).forEach(([key, value]) => {
    if (value) url.searchParams.append(key, value)
  });

  try {
    const response = await fetch(url.toString(), {
      next: { revalidate },
    });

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
): Promise<PaginatedResponse<MediaItem>> {
  const data = await fetchFromTmdb<PaginatedResponse<MediaItem>>(
    "/search/multi",
    { query },
    43200 // 12 hours
  );

  let filteredResults = data.results.filter(
    (item) => (item.media_type === "movie" || item.media_type === "tv") && item.poster_path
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
): Promise<PaginatedResponse<MediaItem>> {
  const endpoint = mediaType === 'all' ? '/discover/movie' : `/discover/${mediaType}`;
  
  const formattedFilters: Record<string, string> = {};
  for (const key in filters) {
    if (filters[key] !== undefined) {
      formattedFilters[key] = String(filters[key]);
    }
  }

  if(mediaType === 'all') {
    const [movies, tvShows] = await Promise.all([
      fetchFromTmdb<PaginatedResponse<Movie>>('/discover/movie', formattedFilters),
      fetchFromTmdb<PaginatedResponse<TVShow>>('/discover/tv', formattedFilters),
    ]);
    
    const combinedResults = [...movies.results, ...tvShows.results].sort((a,b) => b.popularity - a.popularity);

    return {
      page: 1,
      results: combinedResults,
      total_pages: movies.total_pages + tvShows.total_results,
      total_results: movies.total_results + tvShows.total_results
    }
  }
  
  return fetchFromTmdb(endpoint, formattedFilters);
}
