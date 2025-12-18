
'use client';

import { getTvShowDetails } from "@/lib/tmdb";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { Star, Tv, Calendar, Heart, PlusCircle, PlayCircle, Film, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import type { TVShowDetails, MediaItem, Video } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { WatchModal } from "@/components/movie/watch-modal";
import { convertToAffiliateLink } from "@/lib/affiliate";
import { useApp } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { useFavorites } from "@/hooks/use-favorites";
import { useWatchlist } from "@/hooks/use-watchlist";

export default function TvShowDetailPage() {
  const params = useParams();
  const { user } = useApp();
  const { toast } = useToast();
  const [show, setShow] = useState<TVShowDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [isWatchModalOpen, setIsWatchModalOpen] = useState(false);
  const [trailer, setTrailer] = useState<Video | null>(null);

  const showWithMediaType: MediaItem | null = show ? { ...show, media_type: 'tv' } : null;

  const { isFavorite, toggleFavorite } = useFavorites(showWithMediaType);
  const { inWatchlist, toggleWatchlist } = useWatchlist(showWithMediaType);
  
  useEffect(() => {
    const fetchShow = async () => {
      try {
        const showData = await getTvShowDetails(params.id as string);
        setShow(showData);
        const officialTrailer = showData.videos.results.find(v => v.site === 'YouTube' && v.type === 'Trailer');
        setTrailer(officialTrailer || showData.videos.results.find(v => v.site === 'YouTube') || null);
      } catch (error) {
        notFound();
      } finally {
        setLoading(false);
      }
    };
    fetchShow();
  }, [params.id]);

  const handleFavoriteClick = () => {
    if (!user) {
      toast({ variant: 'destructive', title: 'Please log in', description: 'You need to be logged in to add to favorites.' });
      return;
    }
    toggleFavorite();
    toast({
      title: isFavorite ? 'Removed from Favorites' : 'Added to Favorites',
      description: `${show?.name} has been ${isFavorite ? 'removed from' : 'added to'} your favorites.`,
    });
  };

  const handleWatchlistClick = () => {
    if (!user) {
      toast({ variant: 'destructive', title: 'Please log in', description: 'You need to be logged in to add to your watchlist.' });
      return;
    }
    toggleWatchlist();
     toast({
      title: inWatchlist ? 'Removed from Watchlist' : 'Added to Watchlist',
      description: `${show?.name} has been ${inWatchlist ? 'removed from' : 'added to'} your watchlist.`,
    });
  };

  if (loading || !show) {
     return (
      <div>
        <Skeleton className="h-[50vh] w-full" />
        <div className="container -mt-32 max-w-screen-xl">
            <div className="flex items-end gap-8">
                <Skeleton className="relative aspect-[2/3] w-64 shrink-0 rounded-lg shadow-2xl" />
                <div className="flex flex-col gap-4 py-4 w-full">
                    <Skeleton className="h-12 w-3/4" />
                    <Skeleton className="h-6 w-1/2" />
                </div>
            </div>
        </div>
      </div>
    );
  }

  const title = show.name;
  const watchProviders = show['watch/providers']?.results.US;
  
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

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button size="lg" onClick={() => setIsWatchModalOpen(true)}>
                <PlayCircle className="mr-2 h-5 w-5" /> Play
              </Button>
               {trailer && (
                 <Button size="lg" variant="secondary" onClick={() => setIsWatchModalOpen(true)}>
                    <Film className="mr-2 h-5 w-5" /> Watch Trailer
                </Button>
              )}
              <Button size="lg" variant={isFavorite ? 'default' : 'secondary'} onClick={handleFavoriteClick} disabled={!user}>
                <Heart className="mr-2 h-5 w-5" /> {isFavorite ? 'Favorited' : 'Add to Favorites'}
              </Button>
              <Button size="lg" variant={inWatchlist ? 'default' : 'outline'} onClick={handleWatchlistClick} disabled={!user}>
                 {inWatchlist ? <CheckCircle className="mr-2 h-5 w-5" /> : <PlusCircle className="mr-2 h-5 w-5" />}
                 {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
              </Button>
            </div>

            {watchProviders && (
                <div className="space-y-6">
                    <h2 className="text-2xl font-semibold">Where to Watch</h2>
                    <div className="flex flex-col gap-4">
                        {watchProviders.flatrate && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Stream</h3>
                                <div className="flex flex-wrap gap-4">
                                    {watchProviders.flatrate.map(p => (
                                        <a key={p.provider_id} href={convertToAffiliateLink(watchProviders.link, p.provider_name)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 pr-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                                            <Image src={`https://image.tmdb.org/t/p/w45${p.logo_path}`} alt={p.provider_name} width={32} height={32} className="rounded-md" />
                                            <span className="text-sm font-medium">{p.provider_name}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                        {watchProviders.buy && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Buy</h3>
                                <div className="flex flex-wrap gap-4">
                                    {watchProviders.buy.map(p => (
                                        <a key={p.provider_id} href={convertToAffiliateLink(watchProviders.link, p.provider_name)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 pr-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                                            <Image src={`https://image.tmdb.org/t/p/w45${p.logo_path}`} alt={p.provider_name} width={32} height={32} className="rounded-md" />
                                            <span className="text-sm font-medium">{p.provider_name}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                         {watchProviders.rent && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Rent</h3>
                                <div className="flex flex-wrap gap-4">
                                    {watchProviders.rent.map(p => (
                                        <a key={p.provider_id} href={convertToAffiliateLink(watchProviders.link, p.provider_name)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 pr-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                                            <Image src={`https://image.tmdb.org/t/p/w45${p.logo_path}`} alt={p.provider_name} width={32} height={32} className="rounded-md" />
                                            <span className="text-sm font-medium">{p.provider_name}</span>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
      </div>
      {isWatchModalOpen && showWithMediaType && (
        <WatchModal
            item={showWithMediaType}
            trailer={trailer}
            isOpen={isWatchModalOpen}
            onClose={() => setIsWatchModalOpen(false)}
        />
      )}
    </div>
  );
}
