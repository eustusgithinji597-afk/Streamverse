import type {
  PaginatedResponse,
  Movie,
  TVShow,
  MovieDetails,
  TVShowDetails,
} from "./types";
import { cacheTmdbApiResponse } from "@/ai/flows/cache-tmdb-api-response";

const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

async function fetchFromTmdb<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  if (!API_KEY) {
    throw new Error("TMDB_API_KEY is not defined in environment variables.");
  }
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append("api_key", API_KEY);
  Object.entries(params).forEach(([key, value]) =>
    url.searchParams.append(key, value)
  );

  try {
    const response = await fetch(url.toString(), {
      // Use Next.js caching for API responses
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    if (!response.ok) {
      const errorData = await response.json();
      console.error("TMDB API Error:", errorData);
      throw new Error(`TMDB API error! status: ${response.status}`);
    }
    const data = await response.json();

    // Asynchronously call the GenAI flow to simulate caching without blocking the response
    cacheTmdbApiResponse({
      endpoint,
      params,
      response: data,
    }).catch(console.error);

    return data as T;
  } catch (error) {
    console.error("Error fetching from TMDB:", error);
    // In case of a fetch error, we might want to return a default/empty state
    // For now, we re-throw to let the caller handle it (e.g., with a notFound() page)
    throw error;
  }
}

export async function getTrending(
  mediaType: "movie" | "tv" = "movie",
  timeWindow: "day" | "week" = "day"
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
