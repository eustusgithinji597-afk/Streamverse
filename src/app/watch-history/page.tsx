
'use client';

import { useApp } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function WatchHistoryPage() {
    const { user, loading } = useApp();

    return (
      <div className="container max-w-screen-2xl py-8">
        <h1 className="mb-8 text-3xl font-bold">My Watch History</h1>
         {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
             <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : user ? (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">No watch history yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Movies and TV shows you watch will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">Please log in</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            You need to be logged in to see your watch history.
          </p>
          <Button asChild className="mt-6">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      )}
      </div>
    );
  }
