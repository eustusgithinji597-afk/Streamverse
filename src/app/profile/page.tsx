'use client';

import Link from 'next/link';
import { format } from 'date-fns';
import { Bookmark, Clapperboard, Heart, History, type LucideIcon } from 'lucide-react';
import { useApp } from '@/context/app-context';
import { useFavorites } from '@/hooks/use-favorites';
import { useWatchHistory } from '@/hooks/use-watch-history';
import { useWatchlist } from '@/hooks/use-watchlist';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user, loading: authLoading } = useApp();
  const { favorites, loading: favoritesLoading } = useFavorites();
  const { watchlist, loading: watchlistLoading } = useWatchlist();
  const { history, loading: historyLoading } = useWatchHistory();

  const loading = authLoading || favoritesLoading || watchlistLoading || historyLoading;

  if (loading) {
    return (
      <div className="container max-w-screen-xl py-8">
        <div className="grid gap-6">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <div className="grid gap-4 md:grid-cols-3">
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
        <Card className="w-full max-w-xl border-dashed text-center">
          <CardHeader>
            <CardTitle>Your Streamverse profile is waiting</CardTitle>
            <CardDescription>
              Sign in to unlock your dashboard, watch stats, and saved collections.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/login">Log In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const joinedOn = user.metadata.creationTime
    ? format(new Date(user.metadata.creationTime), 'MMMM d, yyyy')
    : 'Unknown';
  const lastSeen = user.metadata.lastSignInTime
    ? format(new Date(user.metadata.lastSignInTime), 'MMMM d, yyyy')
    : 'Unknown';
  const recentHistory = history.slice(0, 5);
  const authProvider =
    user.providerData?.[0]?.providerId === 'google.com' ? 'Google' : 'Email and Password';

  return (
    <div className="container max-w-screen-xl py-8">
      <div className="grid gap-6">
        <Card className="overflow-hidden border-border/60">
          <CardContent className="relative p-0">
            <div className="h-36 bg-[radial-gradient(circle_at_top_left,_hsl(var(--primary)/0.55),_transparent_45%),linear-gradient(135deg,_hsl(var(--background)),_hsl(var(--card))_55%,_hsl(var(--accent)/0.2))]" />
            <div className="px-6 pb-6">
              <div className="-mt-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="flex flex-col gap-4 md:flex-row md:items-end">
                  <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
                    <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'Profile'} />
                    <AvatarFallback className="text-2xl">
                      {user.displayName?.charAt(0).toUpperCase() ||
                        user.email?.charAt(0).toUpperCase() ||
                        'S'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <div>
                      <h1 className="text-3xl font-bold">{user.displayName || 'Streamverse Viewer'}</h1>
                      <p className="text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{authProvider}</Badge>
                      <Badge variant="outline">Joined {joinedOn}</Badge>
                      <Badge variant="outline">Last seen {lastSeen}</Badge>
                    </div>
                  </div>
                </div>
                <Button asChild variant="outline">
                  <Link href="/discover">Explore More</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-3">
          <ProfileStatCard
            href="/favorites"
            icon={Heart}
            label="Favorites"
            value={favorites.length}
            copy="Titles you never want to lose track of."
          />
          <ProfileStatCard
            href="/watchlist"
            icon={Bookmark}
            label="Watchlist"
            value={watchlist.length}
            copy="What you queued up for later."
          />
          <ProfileStatCard
            href="/watch-history"
            icon={History}
            label="Watch History"
            value={history.length}
            copy="Your most recent viewing activity."
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest titles, straight from the watch room.</CardDescription>
          </CardHeader>
          <CardContent>
            {recentHistory.length > 0 ? (
              <div className="space-y-3">
                {recentHistory.map((entry) => {
                  const title =
                    'title' in entry.mediaItem ? entry.mediaItem.title : entry.mediaItem.name;

                  return (
                    <Link
                      key={entry.id}
                      href={`/${entry.mediaType}/${entry.mediaId}`}
                      className="flex items-center justify-between rounded-lg border border-border/60 px-4 py-3 transition-colors hover:bg-muted/50"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium">{title}</p>
                        <p className="text-sm capitalize text-muted-foreground">{entry.mediaType}</p>
                      </div>
                      <div className="text-right text-sm text-muted-foreground">
                        {entry.watchedAt ? format(entry.watchedAt.toDate(), 'MMM d, yyyy') : 'Just now'}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-8 text-center">
                <Clapperboard className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                <p className="font-medium">No viewing activity yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Open a title and start building your watch history.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ProfileStatCard({
  href,
  icon: Icon,
  label,
  value,
  copy,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  value: number;
  copy: string;
}) {
  return (
    <Link href={href}>
      <Card className="h-full transition-colors hover:border-primary/40 hover:bg-muted/40">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-primary/10 p-2 text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-3xl font-black">{value}</span>
          </div>
          <div>
            <CardTitle className="text-lg">{label}</CardTitle>
            <CardDescription>{copy}</CardDescription>
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
