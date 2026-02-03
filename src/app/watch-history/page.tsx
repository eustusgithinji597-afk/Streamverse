'use client';

import { useApp } from '@/context/app-context';
import { useWatchHistory } from '@/hooks/use-watch-history';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { Play } from 'lucide-react';

export default function WatchHistoryPage() {
  const { user, loading: authLoading } = useApp();
  const { history, loading: historyLoading } = useWatchHistory();

  const loading = authLoading || historyLoading;

  return (
    <div className="container max-w-screen-2xl py-8">
      <h1 className="mb-8 text-3xl font-bold">My Watch History</h1>
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
             <Skeleton key={i} className="h-24 w-full rounded-lg" />
          ))}
        </div>
      ) : !user ? (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">Please log in</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            You need to be logged in to see your watch history.
          </p>
          <Button asChild className="mt-6">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      ) : history.length > 0 ? (
        <div className="space-y-4">
          {history.map((item) => {
            const title = 'title' in item.mediaItem ? item.mediaItem.title : item.mediaItem.name;
            return (
              <Link 
                key={item.id} 
                href={`/${item.mediaType}/${item.mediaId}`}
                className="group block overflow-hidden rounded-lg border bg-card transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-4 p-4">
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-md bg-muted">
                    {item.mediaItem.poster_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w92${item.mediaItem.poster_path}`}
                        alt={title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Play className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{title}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{item.mediaType}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">
                      {item.watchedAt ? formatDistanceToNow(item.watchedAt.toDate(), { addSuffix: true }) : 'Just now'}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
          <h3 className="text-xl font-semibold">No watch history yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Movies and TV shows you watch will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
