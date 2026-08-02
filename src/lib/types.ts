
// Lightweight timestamp placeholder (compatible with both Firestore and localStorage)
export interface Timestamp {
  toDate(): Date;
  seconds: number;
  nanoseconds: number;
}

// --- TMDB API Types ---

export interface Video {
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
  id: string;
}

export interface WatchProvider {
  logo_path: string;
  provider_id: number;
  provider_name: string;
  display_priority: number;
}

export interface WatchProviders {
  link: string;
  flatrate?: WatchProvider[];
  rent?: WatchProvider[];
  buy?: WatchProvider[];
}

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

export interface Person {
  id: number;
  name: string;
  profile_path: string | null;
  media_type: 'person';
  popularity: number;
  known_for_department?: string;
  known_for?: (Movie | TVShow)[];
}

export type MediaItem = Movie | TVShow | Person;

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
  videos: { results: Video[] };
  'watch/providers'?: { results: { [countryCode: string]: WatchProviders } };
}

export interface TVShowDetails extends TVShow {
  genres: Genre[];
  episode_run_time: number[];
  number_of_seasons: number;
  videos: { results: Video[] };
  'watch/providers'?: { results: { [countryCode: string]: WatchProviders } };
}

// --- Firestore Types ---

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
  mediaItem: Movie | TVShow;
}

export interface Favorite {
  id: string; // Document ID is mediaId
  userId: string;
  mediaType: 'movie' | 'tv';
  addedAt: Timestamp;
  mediaItem: Movie | TVShow;
}

export interface WatchlistItem {
  id: string; // Document ID is mediaId
  userId: string;
  mediaType: 'movie' | 'tv';
  addedAt: Timestamp;
  mediaItem: Movie | TVShow;
}
