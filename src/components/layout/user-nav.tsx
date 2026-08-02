"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Film, Heart, ListOrdered, History, Compass } from "lucide-react";

export default function UserNav() {
  return (
    <div className="flex items-center gap-1">
      <Button asChild variant="ghost" size="sm">
        <Link href="/discover" className="flex items-center gap-1">
          <Compass className="h-4 w-4" />
          <span className="hidden sm:inline">Discover</span>
        </Link>
      </Button>
      <Button asChild variant="ghost" size="sm">
        <Link href="/favorites" className="flex items-center gap-1">
          <Heart className="h-4 w-4" />
          <span className="hidden sm:inline">Favorites</span>
        </Link>
      </Button>
      <Button asChild variant="ghost" size="sm">
        <Link href="/watchlist" className="flex items-center gap-1">
          <ListOrdered className="h-4 w-4" />
          <span className="hidden sm:inline">Watchlist</span>
        </Link>
      </Button>
      <Button asChild variant="ghost" size="sm">
        <Link href="/watch-history" className="flex items-center gap-1">
          <History className="h-4 w-4" />
          <span className="hidden sm:inline">History</span>
        </Link>
      </Button>
    </div>
  );
}
