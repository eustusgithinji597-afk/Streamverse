import { searchMoviesAndTv } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import { MovieCard } from "@/components/movie/movie-card";
import { MediaItem } from "@/lib/types";

export default async function SearchPage({
  params,
}: {
  params: { query: string[] };
}) {
  const query = params.query ? decodeURIComponent(params.query.join(" ")) : "";
  
  if (!query) {
    notFound();
  }

  const searchResults = await searchMoviesAndTv(query);

  return (
    <div className="container max-w-screen-2xl py-8">
      <h1 className="mb-8 text-3xl font-bold">Search results for &quot;{query}&quot;</h1>
      {searchResults.results.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {searchResults.results.map((item: MediaItem) => (
            <MovieCard key={item.id} item={item} mediaType={item.media_type} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
            <h3 className="text-xl font-semibold">No results found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
                We couldn&apos;t find any movies or TV shows matching your search.
            </p>
        </div>
      )}
    </div>
  );
}
