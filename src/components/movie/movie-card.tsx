import Image from "next/image";
import Link from "next/link";
import type { Movie, TVShow } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Film, Tv } from "lucide-react";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  item: Movie | TVShow;
  mediaType: "movie" | "tv" | "all";
  className?: string;
}

export function MovieCard({ item, mediaType, className }: MovieCardProps) {
  const finalMediaType = item.media_type || mediaType;
  const title = "title" in item ? item.title : item.name;
  const releaseDate =
    "release_date" in item ? item.release_date : item.first_air_date;

  if (mediaType === 'all' && finalMediaType === 'person') {
    return null;
  }
  
  return (
    <Link href={`/${finalMediaType}/${item.id}`} className="block group">
      <Card className={cn("overflow-hidden border-0 bg-transparent shadow-none transition-transform duration-300 ease-in-out group-hover:scale-105", className)}>
        <CardContent className="p-0">
          <div className="relative aspect-[2/3] w-full bg-muted rounded-lg overflow-hidden">
            {item.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                data-ai-hint="movie poster"
              />
            ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                    {finalMediaType === 'movie' ? <Film className="w-8 h-8"/> : <Tv className="w-8 h-8"/>}
                </div>
            )}
          </div>
          <div className="pt-3">
            <h3 className="truncate font-semibold">{title}</h3>
            <div className="mt-1 flex items-center justify-between text-sm text-muted-foreground">
              <span>
                {releaseDate ? new Date(releaseDate).getFullYear() : "N/A"}
              </span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span>{item.vote_average.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
