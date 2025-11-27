import type { Movie, TVShow } from "@/lib/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { MovieCard } from "./movie-card";

interface MovieCarouselProps {
  title: string;
  items: (Movie | TVShow)[];
  mediaType: "movie" | "tv";
}

export function MovieCarousel({
  title,
  items,
  mediaType,
}: MovieCarouselProps) {
  return (
    <section className="py-2">
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6 2xl:basis-1/7"
            >
              <div className="p-1">
                <MovieCard item={item} mediaType={mediaType} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-12 hidden md:flex" />
        <CarouselNext className="mr-12 hidden md:flex" />
      </Carousel>
    </section>
  );
}
