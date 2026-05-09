# Streamverse API Documentation

## Overview
This document provides comprehensive documentation for all API integrations and internal utilities in the Streamverse platform.

## Table of Contents
1. [TMDB API Integration](#tmdb-api-integration)
2. [Firebase Services](#firebase-services)
3. [Custom Hooks](#custom-hooks)
4. [Utility Functions](#utility-functions)
5. [API Client](#api-client)

---

## TMDB API Integration

### Configuration
The TMDB API integration is located in `src/lib/tmdb.ts` and uses The Movie Database v3 API.

**API Key**: Stored as environment variable `NEXT_PUBLIC_TMDB_API_KEY`

### Available Functions

#### getTrending()
```typescript
getTrending(mediaType: "all" | "movie" | "tv" = "all", timeWindow: "day" | "week" = "week")
→ Promise<PaginatedResponse<Movie | TVShow>>
```
Fetches trending content for the specified time window.

**Example:**
```typescript
const trendingMovies = await getTrending("movie", "week");
```

#### getPopularMovies()
```typescript
getPopularMovies() → Promise<PaginatedResponse<Movie>>
```
Fetches currently popular movies.

#### getTopRatedMovies()
```typescript
getTopRatedMovies() → Promise<PaginatedResponse<Movie>>
```
Fetches top-rated movies of all time.

#### getPopularTvShows()
```typescript
getPopularTvShows() → Promise<PaginatedResponse<TVShow>>
```
Fetches currently popular TV shows.

#### getMovieDetails()
```typescript
getMovieDetails(id: string) → Promise<MovieDetails>
```
Fetches detailed information about a specific movie, including videos and watch providers.

**Example:**
```typescript
const movieDetails = await getMovieDetails("550"); // Fight Club
```

#### getTvShowDetails()
```typescript
getTvShowDetails(id: string) → Promise<TVShowDetails>
```
Fetches detailed information about a specific TV show.

#### searchMoviesAndTv()
```typescript
searchMoviesAndTv(query: string, limit?: number) → Promise<PaginatedResponse<MediaItem>>
```
Searches for movies and TV shows across the database.

**Example:**
```typescript
const results = await searchMoviesAndTv("Inception", 10);
```

#### getGenres()
```typescript
getGenres(mediaType: 'movie' | 'tv') → Promise<{ genres: Genre[] }>
```
Fetches available genres for the specified media type.

#### discoverMedia()
```typescript
discoverMedia(
  mediaType: "movie" | "tv" | "all",
  filters: Record<string, string | number | undefined>
) → Promise<PaginatedResponse<MediaItem>>
```
Advanced discovery with filtering options.

**Available Filters:**
- `with_genres`: Comma-separated genre IDs
- `first_air_date_year`: Release year (TV shows)
- `primary_release_year`: Release year (movies)
- `vote_average.gte`: Minimum rating
- `sort_by`: Sort order (popularity.desc, rating.desc, etc.)
- `with_origin_country`: Country code (US, UK, etc.)

---

## Firebase Services

### Authentication (`src/lib/firebase.ts`)

#### signInWithEmailAndPassword()
Firebase built-in function for email/password authentication.

```typescript
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

await signInWithEmailAndPassword(auth, email, password);
```

#### createUserWithEmailAndPassword()
Firebase built-in function for creating new accounts.

#### signInWithRedirect()
Firebase built-in function for Google OAuth sign-in.

```typescript
import { signInWithRedirect } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

await signInWithRedirect(auth, googleProvider);
```

### Firestore Operations (`src/lib/firestore.ts`)

#### Ratings
```typescript
// Get all ratings for a media item
getRatings(mediaId: string, mediaType: "movie" | "tv", callback: (ratings: Rating[]) => void)

// Submit or update a rating
upsertRating(userId: string, mediaId: string, mediaType: "movie" | "tv", rating: number)
```

#### Comments
```typescript
// Get all comments for a media item
getComments(mediaId: string, mediaType: "movie" | "tv", callback: (comments: Comment[]) => void)

// Submit a comment
addComment(
  userId: string,
  userDisplayName: string,
  userPhotoURL: string | null,
  mediaId: string,
  mediaType: "movie" | "tv",
  comment: string
)
```

#### Favorites
```typescript
// Add to favorites
addFavorite(userId: string, item: MediaItem)

// Remove from favorites
removeFavorite(userId: string, mediaId: number)
```

#### Watchlist
```typescript
// Add to watchlist
addWatchlist(userId: string, item: MediaItem)

// Remove from watchlist
removeWatchlist(userId: string, mediaId: number)
```

#### Watch History
```typescript
// Add to watch history
addToHistory(userId: string, item: MediaItem)
```

---

## Custom Hooks

### useApp()
Global app context for authentication state.

```typescript
const { user, loading } = useApp();
```

### useFavorites()
Manage user favorites collection.

```typescript
const { favorites, isFavorite, toggleFavorite, loading } = useFavorites(mediaItem);
```

### useWatchlist()
Manage user watchlist.

```typescript
const { watchlist, inWatchlist, toggleWatchlist, loading } = useWatchlist(mediaItem);
```

### useWatchHistory()
Retrieve user watch history.

```typescript
const { history, loading } = useWatchHistory();
```

### useRatings()
Handle ratings and display community ratings.

```typescript
const { ratings, averageRating, userRating, postRating } = useRatings(mediaId, mediaType);
```

### useComments()
Handle comments and community discussion.

```typescript
const { comments, postComment } = useComments(mediaId, mediaType);
```

### useToast()
Trigger toast notifications.

```typescript
const { toast } = useToast();
toast({ title: "Success", description: "Action completed" });
```

### useMobile()
Detect if user is on mobile device.

```typescript
const isMobile = useMobile();
```

### Custom Hooks Library (`use-custom-hooks.ts`)

#### useLocalStorage()
Persist state to browser localStorage.

```typescript
const { value, setValue, removeValue, isLoading } = useLocalStorage("theme", "dark");
```

#### useSessionStorage()
Persist state to browser sessionStorage.

```typescript
const [value, setValue] = useSessionStorage("tempData", {});
```

#### useDebounce()
Debounce value changes.

```typescript
const debouncedSearchQuery = useDebounce(searchQuery, 300);
```

#### useThrottle()
Throttle function calls.

```typescript
const throttledScroll = useThrottle(() => handleScroll(), 100);
```

#### usePrevious()
Access previous value.

```typescript
const prevValue = usePrevious(currentValue);
```

#### useIsMounted()
Check if component is mounted.

```typescript
const isMounted = useIsMounted();
```

#### useAsync()
Handle async operations with loading/error states.

```typescript
const { loading, data, error, execute } = useAsync(
  () => fetch("/api/data").then(r => r.json()),
  true
);
```

#### useOnlineStatus()
Detect online/offline status.

```typescript
const isOnline = useOnlineStatus();
```

#### useCopyToClipboard()
Copy text to clipboard.

```typescript
const [isCopied, copy] = useCopyToClipboard();
await copy("Text to copy");
```

#### useMediaQuery()
Detect media query matches.

```typescript
const isWide = useMediaQuery("(min-width: 768px)");
```

#### useKeyboardShortcut()
Handle keyboard shortcuts.

```typescript
useKeyboardShortcut("s", () => focus(searchInput), true); // Ctrl+S
```

#### useCounter()
Simple counter hook.

```typescript
const { count, increment, decrement, reset, set } = useCounter(0, 0, 10);
```

---

## Utility Functions

### Validators (`src/lib/validators.ts`)

#### Email Validation
```typescript
validators.email("user@example.com") → boolean
```

#### Password Strength
```typescript
validators.password("SecurePass123!")
→ { isValid: boolean, strength: "weak" | "medium" | "strong" }
```

#### URL Validation
```typescript
validators.url("https://example.com") → boolean
```

#### Number Validation
```typescript
validators.integer("123") → boolean
validators.positiveInteger("123") → boolean
validators.rating(8.5) → boolean
```

### String Utilities

```typescript
stringUtils.capitalize("hello") → "Hello"
stringUtils.truncate("Long text", 5) → "Lo..."
stringUtils.slug("Hello World") → "hello-world"
stringUtils.cleanWhitespace("  hello   world  ") → "hello world"
```

### Number Utilities

```typescript
numberUtils.formatComma(1000000) → "1,000,000"
numberUtils.formatCompact(1500000) → "1.5M"
numberUtils.formatPercent(0.85, 1) → "85.0%"
numberUtils.clamp(5, 0, 10) → 5
numberUtils.round(3.14159, 2) → 3.14
```

### Array Utilities

```typescript
arrayUtils.unique([1, 2, 2, 3]) → [1, 2, 3]
arrayUtils.shuffle([1, 2, 3]) → [random order]
arrayUtils.chunk([1, 2, 3, 4], 2) → [[1, 2], [3, 4]]
arrayUtils.flatten([1, [2, 3], [4, [5]]]) → [1, 2, 3, 4, 5]
arrayUtils.difference([1, 2, 3], [2]) → [1, 3]
```

### Date Utilities

```typescript
dateUtils.isValid(new Date()) → boolean
dateUtils.toISO(date) → string
dateUtils.getAge(birthDate) → number
dateUtils.isPast(date) → boolean
dateUtils.isFuture(date) → boolean
dateUtils.daysBetween(date1, date2) → number
```

### Object Utilities

```typescript
objectUtils.deepClone(obj) → T
objectUtils.merge(obj1, obj2) → merged object
objectUtils.pick(obj, ["key1", "key2"]) → Pick<T, Keys>
objectUtils.omit(obj, ["key1"]) → Omit<T, Keys>
objectUtils.isEmpty(obj) → boolean
objectUtils.flatKeys(obj) → string[]
```

---

## API Client

### Enhanced API Client (`src/lib/api-client.ts`)

Provides standardized error handling for API requests.

#### Usage
```typescript
import { apiClient } from "@/lib/api-client";

// GET request
const response = await apiClient.get<User>("/api/user");

if (response.success) {
  console.log(response.data);
} else {
  console.error(response.error?.message);
}
```

#### Available Methods
- `get<T>(endpoint)` - GET request
- `post<T>(endpoint, data)` - POST request
- `put<T>(endpoint, data)` - PUT request
- `patch<T>(endpoint, data)` - PATCH request
- `delete<T>(endpoint)` - DELETE request
- `batch<T>(requests)` - Execute multiple requests

#### Error Handling
```typescript
const response = await apiClient.get<Data>("/api/data");

if (!response.success) {
  const error = response.error;
  console.error(error.code);     // "HTTP_404", "NETWORK_ERROR"
  console.error(error.message);  // "Not Found"
  console.error(error.statusCode); // 404
}
```

---

## Logger Utility

### Logger (`src/lib/logger.ts`)

Comprehensive logging with different levels.

```typescript
import { logger } from "@/lib/logger";

logger.debug("Debug message", { context: "data" });
logger.info("Info message");
logger.warn("Warning message");
logger.error("Error message", error);
logger.perf("Operation", 150, 1000); // With threshold
logger.time("label", () => expensiveOperation());
await logger.timeAsync("label", () => asyncOperation());

// Get logs
logger.getLogs("error"); // Filter by level
logger.getSummary(); // { debug: 5, info: 10, warn: 2, error: 1 }
logger.exportLogs(); // JSON export
logger.clearLogs(); // Clear all
```

---

## Caching Utility

### Cache Management (`src/lib/cache.ts`)

```typescript
import { apiCache, cachedFetch, clearCachePattern } from "@/lib/cache";

// Manual caching
apiCache.set("key", data, 3600); // 1 hour TTL
const cached = apiCache.get("key");

// Cached fetch
const data = await cachedFetch<User>("/api/user", {}, 3600);

// Clear patterns
clearCachePattern("fetch:.*user.*");
```

---

## Error Handling

### Auth Errors (`src/lib/auth-errors.ts`)

Provides user-friendly error messages for Firebase auth errors.

```typescript
import { getAuthErrorMessage } from "@/lib/auth-errors";

const message = getAuthErrorMessage("auth/email-already-in-use");
// "This email is already registered with an account."
```

---

## Best Practices

1. **Always check response.success** before accessing response.data
2. **Use try-catch for async operations** or handle errors in the response
3. **Utilize caching** for frequently accessed data
4. **Log important operations** using the logger utility
5. **Validate user input** using the validators utility
6. **Use debouncing/throttling** for high-frequency events
7. **Handle offline scenarios** with useOnlineStatus hook
8. **Clear sensitive data** when users log out

---

## Environment Variables

Required environment variables (see `.env.example`):

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_TMDB_API_KEY
```

---

## Support

For more information, visit:
- [TMDB API Docs](https://www.themoviedb.org/settings/api)
- [Firebase Docs](https://firebase.google.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
