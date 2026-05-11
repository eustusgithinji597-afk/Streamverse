'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { SlidersHorizontal } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { COUNTRIES } from '@/lib/countries';

export function FilterSheet() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const currentYear = new Date().getFullYear();
  
  const initialMediaType = () => {
    const value = searchParams.get('media_type');
    return value === 'movie' || value === 'tv' || value === 'all' ? value : 'all';
  };

  // Initialize state from URL params or defaults
  const [mediaType, setMediaType] = useState<'movie' | 'tv' | 'all'>(initialMediaType);
  const [selectedGenres, setSelectedGenres] = useState<number[]>(searchParams.get('genres')?.split(',').map(Number) || []);
  const [releaseYear, setReleaseYear] = useState<number[]>([Number(searchParams.get('year')) || currentYear]);
  const [userScore, setUserScore] = useState<number[]>([Number(searchParams.get('rating')) || 0]);
  const [country, setCountry] = useState(searchParams.get('country') || 'any');
  const [sortBy, setSortBy] = useState(searchParams.get('sort_by') || 'popularity.desc');

  const [movieGenres, setMovieGenres] = useState<Genre[]>([]);
  const [tvGenres, setTvGenres] = useState<Genre[]>([]);

  useEffect(() => {
    async function fetchGenres() {
      const [movies, tv] = await Promise.all([
        getGenres('movie'),
        getGenres('tv'),
      ]);
      if (movies?.genres) {
        setMovieGenres(movies.genres);
      }
      if (tv?.genres) {
        setTvGenres(tv.genres);
      }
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
    params.set('year', String(releaseYear[0]));
    params.set('rating', String(userScore[0]));
    if (country && country !== 'any') {
      params.set('country', country);
    }
    if (sortBy) {
        params.set('sort_by', sortBy);
    }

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
            <Label>Sort By</Label>
            <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="popularity.desc">Popularity Descending</SelectItem>
                    <SelectItem value="popularity.asc">Popularity Ascending</SelectItem>
                    <SelectItem value="vote_average.desc">Rating Descending</SelectItem>
                    <SelectItem value="vote_average.asc">Rating Ascending</SelectItem>
                    <SelectItem value="primary_release_date.desc">Release Date Descending</SelectItem>
                    <SelectItem value="primary_release_date.asc">Release Date Ascending</SelectItem>
                </SelectContent>
            </Select>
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
            <Label>Country of Origin</Label>
            <Select value={country} onValueChange={setCountry}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a country" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    {COUNTRIES.map(c => <SelectItem key={c.iso_3166_1} value={c.iso_3166_1}>{c.english_name}</SelectItem>)}
                </SelectContent>
            </Select>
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
