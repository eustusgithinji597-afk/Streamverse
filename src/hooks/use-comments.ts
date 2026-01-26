
"use client";

import { useState, useEffect } from "react";
import { getComments } from "@/lib/firestore";
import type { Comment } from "@/lib/types";

export const useComments = (mediaId: string, mediaType: "movie" | "tv") => {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    if (!mediaId) return;

    const unsubscribe = getComments(mediaId, mediaType, (newComments) => {
      setComments(newComments);
    });

    return () => unsubscribe();
  }, [mediaId, mediaType]);

  const postComment = async () => {
    // This feature will be implemented later.
  };

  return { comments, postComment };
};
