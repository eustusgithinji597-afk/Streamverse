/**
 * Caching utility for API responses
 * Provides memory-based caching with TTL support
 */

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class Cache {
  private store: Map<string, CacheEntry<any>> = new Map();

  set<T>(key: string, data: T, ttlSeconds: number = 3600): void {
    this.store.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttlSeconds * 1000,
    });
  }

  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) return null;

    const now = Date.now();
    const isExpired = now - entry.timestamp > entry.ttl;

    if (isExpired) {
      this.store.delete(key);
      return null;
    }

    return entry.data as T;
  }

  clear(): void {
    this.store.clear();
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  has(key: string): boolean {
    const entry = this.store.get(key);
    if (!entry) return false;

    const now = Date.now();
    const isExpired = now - entry.timestamp > entry.ttl;

    if (isExpired) {
      this.store.delete(key);
      return false;
    }

    return true;
  }

  size(): number {
    return this.store.size;
  }

  keys(): string[] {
    return Array.from(this.store.keys());
  }
}

// Export a singleton instance
export const apiCache = new Cache();

/**
 * Memoized fetch wrapper with built-in caching
 */
export async function cachedFetch<T>(
  url: string,
  options?: RequestInit,
  cacheTtl?: number
): Promise<T> {
  const cacheKey = `fetch:${url}`;

  // Check cache first
  const cached = apiCache.get<T>(cacheKey);
  if (cached) {
    return cached;
  }

  // Fetch from API
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json() as T;

  // Cache the result
  if (cacheTtl) {
    apiCache.set(cacheKey, data, cacheTtl);
  }

  return data;
}

/**
 * Clear cache on specific patterns
 */
export function clearCachePattern(pattern: string): void {
  const keys = apiCache.keys();
  const regex = new RegExp(pattern);
  keys.forEach(key => {
    if (regex.test(key)) {
      apiCache.delete(key);
    }
  });
}
