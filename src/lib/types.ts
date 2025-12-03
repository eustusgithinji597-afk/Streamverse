import type { Timestamp } from "firebase/firestore";

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  media_type: 'movie';
  popularity: number;
}

export interface TVShow {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  first_air_date: string;
  vote_average: number;
  genre_ids: number[];
  media_type: 'tv';
  popularity: number;
}

export type MediaItem = Movie | TVShow;

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number;
}

export interface TVShowDetails extends TVShow {
  genres: Genre[];
  episode_run_time: number[];
  number_of_seasons: number;
}

// Firestore Types
export interface Rating {
  id: string;
  userId: string;
  mediaId: string;
  mediaType: 'movie' | 'tv';
  rating: number;
  createdAt: Timestamp;
}

export interface Comment {
  id: string;
  userId: string;
  userDisplayName: string;
  userPhotoURL: string | null;
  mediaId: string;
  mediaType: 'movie' | 'tv';
  comment: string;
  createdAt: Timestamp;
}

export interface WatchHistoryItem {
  id: string;
  userId: string;
  mediaId: string;
  mediaType: 'movie' | 'tv';
  watchedAt: Timestamp;
  mediaItem: MediaItem;
}
