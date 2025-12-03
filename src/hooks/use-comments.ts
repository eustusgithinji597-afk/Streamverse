
"use client";

import { useState, useEffect } from "react";
import { getComments, addComment } from "@/lib/firestore";
import type { Comment } from "@/lib/types";
import type { User } from "firebase/auth";

export const useComments = (mediaId: string, mediaType: "movie" | "tv") => {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    if (!mediaId) return;

    const unsubscribe = getComments(mediaId, mediaType, (newComments) => {
      setComments(newComments);
    });

    return () => unsubscribe();
  }, [mediaId, mediaType]);

  const postComment = async (user: User, comment: string) => {
    if (!user) throw new Error("User must be logged in to comment.");
    await addComment(user, mediaId, mediaType, comment);
  };

  return { comments, postComment };
};
