
import Link from "next/link";
import { Clapperboard, Terminal } from "lucide-react";
import UserNav from "./user-nav";
import { SearchBar } from "../search/search-bar";
import { FilterSheet } from "../filter/filter-sheet";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Header() {
  const isTmdbApiKeyMissing = !process.env.NEXT_PUBLIC_TMDB_API_KEY || process.env.NEXT_PUBLIC_TMDB_API_KEY === 'YOUR_TMDB_API_KEY_HERE';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Clapperboard className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">Streamverse</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          {isTmdbApiKeyMissing ? (
            <div className="flex-1 overflow-hidden">
                <Alert variant="destructive" className="py-2 px-4 h-auto">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle className="text-xs">TMDB API Key Missing</AlertTitle>
                    <AlertDescription className="text-xs hidden md:block">
                        Please add your TMDB API key to the <strong>.env</strong> file.
                    </AlertDescription>
                </Alert>
            </div>
          ) : (
            <>
              <div className="flex-1 md:grow-0">
                <SearchBar />
              </div>
              <FilterSheet />
            </>
          )}
           <div className="ml-2">
            <UserNav />
          </div>
        </div>
      </div>
    </header>
  );
}
