
"use client";

import { useState, useEffect } from "react";
import { getRatings, setRating } from "@/lib/firestore";
import type { Rating } from "@/lib/types";

export const useRatings = (mediaId: string, mediaType: "movie" | "tv") => {
  const [ratings, setRatings] = useState<Rating[]>([]);
  
  useEffect(() => {
    if (!mediaId) return;
    const unsubscribe = getRatings(mediaId, mediaType, (newRatings) => {
      setRatings(newRatings);
    });
    return () => unsubscribe();
  }, [mediaId, mediaType]);

  const averageRating =
    ratings.length > 0
      ? ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length
      : 0;

  const getUserRating = (userId: string): number | undefined => {
    return ratings.find((r) => r.userId === userId)?.rating;
  };

  const postRating = async (userId: string, rating: number) => {
    await setRating(userId, mediaId, mediaType, rating);
  };

  return { ratings, averageRating, getUserRating, postRating };
};
