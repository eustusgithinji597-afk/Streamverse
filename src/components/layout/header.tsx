
import Link from "next/link";
import { Suspense } from "react";
import { Clapperboard } from "lucide-react";
import UserNav from "./user-nav";
import { SearchBar } from "../search/search-bar";
import { FilterSheet } from "../filter/filter-sheet";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Clapperboard className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">Streamverse</span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          <div className="flex-1 md:grow-0">
            <SearchBar />
          </div>
          <Suspense fallback={null}>
            <FilterSheet />
          </Suspense>
          <div className="ml-2">
            <UserNav />
          </div>
        </div>
      </div>
    </header>
  );
}
