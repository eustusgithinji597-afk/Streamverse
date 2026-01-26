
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
    // Auth code removed
    console.log("Authentication has been removed. Cannot post comment.");
  };

  return { comments, postComment };
};
