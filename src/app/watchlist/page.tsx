
"use client";

import { useApp } from "@/context/app-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useWatchlist } from "@/hooks/use-watchlist";
import { MovieCard } from "@/components/movie/movie-card";

export default function WatchlistPage() {
  const { user, loading: userLoading } = useApp();
  const router = useRouter();
  const { watchlist, loading: watchlistLoading } = useWatchlist();

  const isLoading = userLoading || watchlistLoading;

  useEffect(() => {
    if (!userLoading && !user) {
      router.push("/login?redirect=/watchlist");
    }
  }, [user, userLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container max-w-screen-2xl py-8">
      <h1 className="mb-8 text-3xl font-bold">My Watchlist</h1>
      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {watchlist.map((item) => (
            <MovieCard key={item.id} item={item.mediaItem} mediaType={item.mediaType} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">Your watchlist is empty</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Add movies and TV shows to your watchlist to see them here.
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Browse Content</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
