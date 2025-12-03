import type {
  PaginatedResponse,
  Movie,
  TVShow,
  MovieDetails,
  TVShowDetails,
  MediaItem,
} from "./types";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

async function fetchFromTmdb<T>(
  endpoint: string,
  params: Record<string, string> = {},
  revalidate = 3600
): Promise<T> {
  if (!API_KEY) {
    throw new Error(
      "NEXT_PUBLIC_TMDB_API_KEY is not defined in environment variables. Please get a key from https://www.themoviedb.org/documentation/api and add it to your .env file."
    );
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append("api_key", API_KEY);
  Object.entries(params).forEach(([key, value]) =>
    url.searchParams.append(key, value)
  );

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
  return fetchFromTmdb(`/movie/${id}`);
}

export async function getTvShowDetails(id: string): Promise<TVShowDetails> {
  return fetchFromTmdb(`/tv/${id}`);
}

export async function searchMoviesAndTv(
  query: string,
  limit?: number
): Promise<PaginatedResponse<MediaItem>> {
  const data = await fetchFromTmdb<PaginatedResponse<MediaItem>>(
    "/search/multi",
    { query },
    43200
  );

  // Filter out people, etc.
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
