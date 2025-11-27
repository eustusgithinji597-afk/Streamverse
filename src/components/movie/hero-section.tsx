import type { Movie, TVShow } from "@/lib/types";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { Info, PlayCircle } from "lucide-react";

interface HeroSectionProps {
  item: Movie | TVShow;
  mediaType: "movie" | "tv";
}

export function HeroSection({ item, mediaType }: HeroSectionProps) {
  const title = "title" in item ? item.title : item.name;

  return (
    <div className="relative h-[60vh] w-full md:h-[85vh]">
      {item.backdrop_path && (
        <Image
          src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
          alt={title}
          fill
          className="object-cover"
          priority
          data-ai-hint="background image"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 flex items-end">
        <div className="container max-w-screen-2xl p-4 md:p-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold text-foreground drop-shadow-lg md:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground line-clamp-3 drop-shadow-lg md:text-lg">
              {item.overview}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href={`/${mediaType}/${item.id}`}>
                  <PlayCircle className="mr-2" />
                  Play
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={`/${mediaType}/${item.id}`}>
                  <Info className="mr-2" />
                  More Info
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
