
"use client";

import { useState, useEffect } from "react";
import { getRatings } from "@/lib/firestore";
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
    return undefined;
  };

  const postRating = async (rating: number) => {
    console.log("Authentication has been removed. Cannot post rating.");
  };

  return { ratings, averageRating, getUserRating, postRating };
};
