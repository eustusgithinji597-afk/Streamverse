
"use client";

import { useState, useEffect } from "react";
import { getRatings, upsertRating } from "@/lib/firestore";
import type { Rating } from "@/lib/types";
import { useApp } from "@/context/app-context";
import { useToast } from "./use-toast";

export const useRatings = (mediaId: string, mediaType: "movie" | "tv") => {
  const [ratings, setRatings] = useState<Rating[]>([]);
  const { user } = useApp();
  const { toast } = useToast();

  useEffect(() => {
    if (!mediaId) return;
    const unsubscribe = getRatings(mediaId, mediaType, (newRatings) => {
      setRatings(newRatings);
    });
    return () => unsubscribe();
  }, [mediaId, mediaType]);

  const averageRating =
    ratings.length > 0
      ? ratings.reduce((acc: number, r: Rating) => acc + r.rating, 0) / ratings.length
      : 0;

  const getUserRating = (userId: string): number | undefined => {
    return ratings.find((entry: Rating) => entry.userId === userId)?.rating;
  };

  const userRating = user ? getUserRating(user.uid) : undefined;

  const postRating = async (rating: number) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need an account to rate titles.",
        variant: "destructive",
      });
      return false;
    }

    try {
      await upsertRating(user.uid, mediaId, mediaType, rating);
      toast({
        title: userRating ? "Rating updated" : "Rating saved",
        description: `You rated this title ${rating}/10.`,
      });
      return true;
    } catch (error) {
      console.error("Error saving rating:", error);
      toast({
        title: "Rating failed",
        description: "We couldn't save your rating right now.",
        variant: "destructive",
      });
      return false;
    }
  };

  return { ratings, averageRating, getUserRating, userRating, postRating };
};
