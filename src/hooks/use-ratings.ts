"use client";

import { useState, useEffect } from "react";
import type { Rating } from "@/lib/types";

const STORAGE_KEY = "streamverse_ratings";

function getStoredRatings(): Rating[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRatings(ratings: Rating[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
}

export const useRatings = (mediaId: string, mediaType: "movie" | "tv") => {
  const [ratings, setRatings] = useState<Rating[]>([]);

  useEffect(() => {
    const all = getStoredRatings();
    const filtered = all.filter((r) => r.mediaId === mediaId && r.mediaType === mediaType);
    setRatings(filtered);
  }, [mediaId, mediaType]);

  const averageRating =
    ratings.length > 0
      ? ratings.reduce((acc: number, r: Rating) => acc + r.rating, 0) / ratings.length
      : 0;

  const userRating = ratings.length > 0 ? ratings[0]?.rating : undefined;

  const postRating = async (rating: number) => {
    const all = getStoredRatings();
    const existingIndex = all.findIndex((r) => r.mediaId === mediaId && r.mediaType === mediaType);

    if (existingIndex >= 0) {
      all[existingIndex].rating = rating;
    } else {
      all.unshift({
        id: Date.now().toString(),
        mediaId,
        mediaType,
        userId: "anonymous",
        rating,
        createdAt: new Date().toISOString(),
      } as Rating);
    }

    saveRatings(all);
    setRatings(all.filter((r) => r.mediaId === mediaId && r.mediaType === mediaType));
    return true;
  };

  return { ratings, averageRating, getUserRating: () => userRating, userRating, postRating };
};
