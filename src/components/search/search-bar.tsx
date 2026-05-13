"use client";

import { useState, useEffect, useCallback, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger, PopoverAnchor } from "@/components/ui/popover";
import { Loader2, Search, Film, Tv } from "lucide-react";
import { searchMoviesAndTv } from "@/lib/tmdb";
import type { Movie, TVShow } from "@/lib/types";

// A simple debounce function
function debounce<F extends (...args: any[]) => any>(func: F, waitFor: number) {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<F>): void => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), waitFor);
  };
}

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<(Movie | TVShow)[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsOpen(false);
    router.push(`/search/${encodeURIComponent(query.trim())}`);
  };

  const fetchResults = useCallback((searchQuery: string) => {
    if (searchQuery.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    startTransition(async () => {
      const data = await searchMoviesAndTv(searchQuery, 10);
      setResults(data.results);
      setIsOpen(true);
    });
  }, []);

  const debouncedFetch = useCallback(debounce(fetchResults, 300), [fetchResults]);

  useEffect(() => {
    debouncedFetch(query);
  }, [query, debouncedFetch]);

  const handleItemClick = () => {
    setIsOpen(false);
    setQuery("");
  };

  return (
    <form onSubmit={handleSearch} className="relative">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverAnchor asChild>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for movies, TV shows..."
                className="w-full rounded-full bg-muted pl-9 focus:bg-background md:w-64 lg:w-96"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => {
                  if (results.length > 0) setIsOpen(true);
                }}
              />
            </div>
        </PopoverAnchor>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] max-h-[70vh] overflow-y-auto p-0">
          {isPending && (
            <div className="flex items-center justify-center p-4">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          )}
          {!isPending && results.length === 0 && query.length > 1 && (
            <div className="p-4 text-center text-sm text-muted-foreground">
              No results for &quot;{query}&quot;
            </div>
          )}
          {!isPending && results.length > 0 && (
            <ul className="divide-y">
              {results.map((item) => {
                const title = item.media_type === 'movie' ? item.title : item.name;
                const releaseDate = item.media_type === 'movie' ? item.release_date : item.first_air_date;
                const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';

                return (
                  <li key={item.id}>
                    <Link
                      href={`/${item.media_type}/${item.id}`}
                      className="block p-2 hover:bg-muted"
                      onClick={handleItemClick}
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative h-16 w-12 shrink-0 bg-muted rounded-md overflow-hidden">
                          {item.poster_path ? (
                            <Image
                              src={`https://image.tmdb.org/t/p/w92${item.poster_path}`}
                              alt={title}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full">
                                {item.media_type === 'movie' ? <Film className="w-6 h-6 text-muted-foreground" /> : <Tv className="w-6 h-6 text-muted-foreground" />}
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold truncate">{title}</p>
                          <p className="text-sm text-muted-foreground">{year}</p>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </PopoverContent>
      </Popover>
    </form>
  );
}
