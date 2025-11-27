"use client";

import { useApp } from "@/context/app-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Loader2 } from "lucide-react";

export default function WatchHistoryPage() {
  const { user, loading } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login?redirect=/watch-history");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container max-w-screen-2xl py-8">
      <h1 className="text-3xl font-bold">My Watch History</h1>
      <div className="mt-8 flex min-h-[50vh] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center">
        <h3 className="text-xl font-semibold">Your watch history is empty</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Movies and TV shows you've watched will appear here.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Browse Content</Link>
        </Button>
      </div>
    </div>
  );
}
