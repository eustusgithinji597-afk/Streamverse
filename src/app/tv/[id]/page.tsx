import { getTvShowDetails } from "@/lib/tmdb";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Star, Tv, Calendar, Heart, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function TvShowDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const show = await getTvShowDetails(params.id).catch(() => notFound());
  const title = show.name;
  
  return (
    <div className="pb-12">
      <div className="relative h-[40vh] w-full md:h-[50vh]">
        {show.backdrop_path && (
          <Image
            src={`https://image.tmdb.org/t/p/original${show.backdrop_path}`}
            alt={title}
            fill
            className="object-cover object-top"
            priority
            data-ai-hint="tv show backdrop"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="container -mt-24 max-w-screen-xl md:-mt-32">
        <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-end">
          <div className="relative aspect-[2/3] w-48 shrink-0 overflow-hidden rounded-lg shadow-2xl md:w-64">
            {show.poster_path && (
              <Image
                src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                alt={title}
                fill
                className="object-cover"
                data-ai-hint="tv show poster"
              />
            )}
          </div>
          <div className="flex flex-col gap-4 py-4 text-center md:text-left">
            <h1 className="text-3xl font-bold md:text-5xl">{title}</h1>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-muted-foreground md:justify-start">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                <span className="font-semibold text-foreground">
                  {show.vote_average.toFixed(1)}
                </span>
              </div>
              <span className="hidden md:block">|</span>
              <div className="flex items-center gap-2">
                <Tv className="h-5 w-5" />
                <span>{show.number_of_seasons} Seasons</span>
              </div>
              <span className="hidden md:block">|</span>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{new Date(show.first_air_date).getFullYear()}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-8">
            <div className="flex flex-wrap gap-2">
              {show.genres.map((genre) => (
                <Badge key={genre.id} variant="outline">
                  {genre.name}
                </Badge>
              ))}
            </div>
            
            <div className="max-w-3xl space-y-4">
                <h2 className="text-2xl font-semibold">Overview</h2>
                <p className="leading-relaxed text-muted-foreground">{show.overview}</p>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <Button size="lg">
                <Heart className="mr-2 h-5 w-5" /> Add to Favorites
              </Button>
              <Button size="lg" variant="outline">
                <PlusCircle className="mr-2 h-5 w-5" /> Add to Watchlist
              </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
