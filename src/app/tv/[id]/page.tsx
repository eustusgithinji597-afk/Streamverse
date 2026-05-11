'use client';

import { getTvShowDetails } from "@/lib/tmdb";
import { validateYouTubeVideo } from "@/lib/youtube";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { Star, Tv, Calendar, PlayCircle, Film, Heart, Bookmark, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import type { TVShowDetails, MediaItem, Video } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { WatchModal } from "@/components/movie/watch-modal";
import { useFavorites } from "@/hooks/use-favorites";
import { useWatchlist } from "@/hooks/use-watchlist";

export default function TvShowDetailPage() {
  const params = useParams();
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
        
        // Find potential trailers
        const officialTrailer = showData.videos.results.find(v => v.site === 'YouTube' && v.type === 'Trailer');
        const anyYouTubeVideo = showData.videos.results.find(v => v.site === 'YouTube');
        
        // Validate the best available trailer
        let validTrailer: Video | null = null;
        if (officialTrailer) {
          const isValid = await validateYouTubeVideo(officialTrailer.key);
          if (isValid) validTrailer = officialTrailer;
        }
        if (!validTrailer && anyYouTubeVideo) {
          const isValid = await validateYouTubeVideo(anyYouTubeVideo.key);
          if (isValid) validTrailer = anyYouTubeVideo;
        }
        
        setTrailer(validTrailer);
      } catch (error) {
        notFound();
      } finally {
        setLoading(false);
      }
    };
    fetchShow();
  }, [params.id]);

  if (loading || !show) {
     return (
      <div className="pb-12">
        <Skeleton className="h-[50vh] w-full" />
        <div className="container -mt-32 max-w-screen-xl">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
                <Skeleton className="relative aspect-[2/3] w-48 md:w-64 shrink-0 rounded-lg shadow-2xl" />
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

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="lg" onClick={() => setIsWatchModalOpen(true)}>
                    <PlayCircle className="mr-2 h-5 w-5" /> Play
                  </Button>
                  {trailer && (
                    <Button size="lg" variant="secondary" onClick={() => setIsWatchModalOpen(true)}>
                        <Film className="mr-2 h-5 w-5" /> Trailer
                    </Button>
                  )}
                  <Button size="lg" variant="outline" onClick={toggleFavorite}>
                    <Heart className={`mr-2 h-5 w-5 ${isFavorite ? 'fill-primary text-primary' : ''}`} /> 
                    {isFavorite ? 'Favorited' : 'Favorite'}
                  </Button>
                  <Button size="lg" variant="outline" onClick={toggleWatchlist}>
                    <Bookmark className={`mr-2 h-5 w-5 ${inWatchlist ? 'fill-primary text-primary' : ''}`} /> 
                    {inWatchlist ? 'In Watchlist' : 'Watchlist'}
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {show.genres.map((genre) => (
                    <Badge key={genre.id} variant="secondary">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
                
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold">Overview</h2>
                    <p className="leading-relaxed text-muted-foreground">{show.overview}</p>
                </div>
            </div>

            <div className="space-y-8">
                {watchProviders ? (
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <h2 className="mb-4 text-xl font-bold flex items-center gap-2">
                           <ExternalLink className="h-5 w-5 text-primary" />
                           Where to Watch
                        </h2>
                        
                        <div className="space-y-6">
                            {watchProviders.flatrate && (
                                <div>
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Stream</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {watchProviders.flatrate.map(p => (
                                            <a key={p.provider_id} href={watchProviders.link} target="_blank" rel="noopener noreferrer" className="group relative flex flex-col items-center gap-1 transition-transform hover:scale-105">
                                                <Image src={`https://image.tmdb.org/t/p/w92${p.logo_path}`} alt={p.provider_name} width={40} height={40} className="rounded-lg shadow-sm" />
                                                <span className="text-[10px] text-center max-w-[60px] leading-tight text-muted-foreground">{p.provider_name}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {watchProviders.rent && (
                                <div>
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Rent</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {watchProviders.rent.map(p => (
                                            <a key={p.provider_id} href={watchProviders.link} target="_blank" rel="noopener noreferrer" className="group relative flex flex-col items-center gap-1 transition-transform hover:scale-105">
                                                <Image src={`https://image.tmdb.org/t/p/w92${p.logo_path}`} alt={p.provider_name} width={40} height={40} className="rounded-lg shadow-sm" />
                                                <span className="text-[10px] text-center max-w-[60px] leading-tight text-muted-foreground">{p.provider_name}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {watchProviders.buy && (
                                <div>
                                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Buy</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {watchProviders.buy.map(p => (
                                            <a key={p.provider_id} href={watchProviders.link} target="_blank" rel="noopener noreferrer" className="group relative flex flex-col items-center gap-1 transition-transform hover:scale-105">
                                                <Image src={`https://image.tmdb.org/t/p/w92${p.logo_path}`} alt={p.provider_name} width={40} height={40} className="rounded-lg shadow-sm" />
                                                <span className="text-[10px] text-center max-w-[60px] leading-tight text-muted-foreground">{p.provider_name}</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        <p className="mt-6 text-[10px] text-muted-foreground italic text-center">
                            Data provided by JustWatch via TMDB.
                        </p>
                    </div>
                ) : (
                    <div className="rounded-xl border bg-muted/30 p-6 text-center">
                        <p className="text-sm text-muted-foreground">Watch provider information is currently unavailable for this title in your region.</p>
                    </div>
                )}
            </div>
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