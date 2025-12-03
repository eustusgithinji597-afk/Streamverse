'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { getGenres } from '@/lib/tmdb';
import type { Genre } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

export function FilterSheet() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [mediaType, setMediaType] = useState<'movie' | 'tv' | 'all'>('all');
  const [movieGenres, setMovieGenres] = useState<Genre[]>([]);
  const [tvGenres, setTvGenres] = useState<Genre[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [releaseYear, setReleaseYear] = useState<number[]>([1980, new Date().getFullYear()]);
  const [userScore, setUserScore] = useState<number[]>([5]);

  useEffect(() => {
    async function fetchGenres() {
      const [movies, tv] = await Promise.all([
        getGenres('movie'),
        getGenres('tv'),
      ]);
      setMovieGenres(movies.genres);
      setTvGenres(tv.genres);
    }
    fetchGenres();
  }, []);

  const handleApplyFilters = () => {
    const params = new URLSearchParams();
    if (mediaType !== 'all') {
      params.set('media_type', mediaType);
    }
    if (selectedGenres.length > 0) {
      params.set('genres', selectedGenres.join(','));
    }
    params.set('year', String(releaseYear[0])); // Using first year for simplicity for now
    params.set('rating', String(userScore[0]));

    router.push(`/discover?${params.toString()}`);
    setIsOpen(false);
  };
  
  const toggleGenre = (genreId: number) => {
    setSelectedGenres(prev => 
        prev.includes(genreId) ? prev.filter(id => id !== genreId) : [...prev, genreId]
    )
  }

  const currentGenres = mediaType === 'movie' ? movieGenres : (mediaType === 'tv' ? tvGenres : [...movieGenres, ...tvGenres].filter((v,i,a)=>a.findIndex(t=>(t.id === v.id))===i))

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="shrink-0">
          <SlidersHorizontal className="h-5 w-5" />
          <span className="sr-only">Open filters</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Advanced Filters</SheetTitle>
          <SheetDescription>
            Refine your search for movies and TV shows.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1 px-1">
        <div className="grid gap-6 py-4">
          <div className="grid gap-3">
            <Label>Media Type</Label>
            <RadioGroup
              defaultValue="all"
              className="flex"
              value={mediaType}
              onValueChange={(value: 'movie' | 'tv' | 'all') => setMediaType(value)}
            >
              <Label className='flex-1'>
                <RadioGroupItem value="all" id="all" className="sr-only" />
                <span className={cn('block w-full text-center p-2 border rounded-md cursor-pointer', mediaType === 'all' && 'bg-primary text-primary-foreground border-primary')}>All</span>
              </Label>
              <Label className='flex-1'>
                <RadioGroupItem value="movie" id="movie" className="sr-only" />
                <span className={cn('block w-full text-center p-2 border rounded-md cursor-pointer', mediaType === 'movie' && 'bg-primary text-primary-foreground border-primary')}>Movies</span>
              </Label>
               <Label className='flex-1'>
                <RadioGroupItem value="tv" id="tv" className="sr-only" />
                <span className={cn('block w-full text-center p-2 border rounded-md cursor-pointer', mediaType === 'tv' && 'bg-primary text-primary-foreground border-primary')}>TV</span>
              </Label>
            </RadioGroup>
          </div>
          <div className="grid gap-3">
            <Label>Genres</Label>
            <div className="flex flex-wrap gap-2">
              {currentGenres.map(genre => (
                <Button
                  key={genre.id}
                  variant={selectedGenres.includes(genre.id) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => toggleGenre(genre.id)}
                  className="text-xs"
                >
                  {genre.name}
                </Button>
              ))}
            </div>
          </div>
          <div className="grid gap-3">
            <Label htmlFor="releaseYear">Release Year: {releaseYear[0]}</Label>
            <Slider
              id="releaseYear"
              min={1900}
              max={new Date().getFullYear()}
              step={1}
              value={releaseYear}
              onValueChange={setReleaseYear}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="userScore">Minimum User Score: {userScore[0]}</Label>
            <Slider
              id="userScore"
              min={0}
              max={10}
              step={0.5}
              value={userScore}
              onValueChange={setUserScore}
            />
          </div>
        </div>
        </ScrollArea>
        <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline">Cancel</Button>
            </SheetClose>
            <Button onClick={handleApplyFilters}>Apply Filters</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
