"use client";

import { useState, useEffect } from "react";
import type { Comment } from "@/lib/types";

const STORAGE_KEY = "streamverse_comments";

function getStoredComments(): Comment[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveComments(comments: Comment[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

export const useComments = (mediaId: string, mediaType: "movie" | "tv") => {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    const all = getStoredComments();
    const filtered = all.filter((c) => c.mediaId === mediaId && c.mediaType === mediaType);
    setComments(filtered);
  }, [mediaId, mediaType]);

  const postComment = async (message: string) => {
    const normalizedMessage = message.trim();
    if (normalizedMessage.length < 3) return false;

    const newComment: Comment = {
      id: Date.now().toString(),
      mediaId,
      mediaType,
      userId: "anonymous",
      userDisplayName: "Guest Viewer",
      userPhotoURL: null,
      comment: normalizedMessage,
      createdAt: { toDate: () => new Date() } as any,
    };

    const all = getStoredComments();
    all.unshift(newComment);
    saveComments(all);
    setComments(all.filter((c) => c.mediaId === mediaId && c.mediaType === mediaType));
    return true;
  };

  return { comments, postComment };
};
