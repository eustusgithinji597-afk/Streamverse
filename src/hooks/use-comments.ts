
"use client";

import { useState, useEffect } from "react";
import { addComment, getComments } from "@/lib/firestore";
import type { Comment } from "@/lib/types";
import { useApp } from "@/context/app-context";
import { useToast } from "./use-toast";

export const useComments = (mediaId: string, mediaType: "movie" | "tv") => {
  const [comments, setComments] = useState<Comment[]>([]);
  const { user } = useApp();
  const { toast } = useToast();

  useEffect(() => {
    if (!mediaId) return;

    const unsubscribe = getComments(mediaId, mediaType, (newComments) => {
      setComments(newComments);
    });

    return () => unsubscribe();
  }, [mediaId, mediaType]);

  const postComment = async (message: string) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need an account to join the discussion.",
        variant: "destructive",
      });
      return false;
    }

    const normalizedMessage = message.trim();
    if (normalizedMessage.length < 3) {
      toast({
        title: "Comment too short",
        description: "Write at least a few words before posting.",
        variant: "destructive",
      });
      return false;
    }

    try {
      await addComment(
        user.uid,
        user.displayName || "Streamverse Viewer",
        user.photoURL || null,
        mediaId,
        mediaType,
        normalizedMessage
      );
      toast({
        title: "Comment posted",
        description: "Your take is now live in the watch room.",
      });
      return true;
    } catch (error) {
      console.error("Error posting comment:", error);
      toast({
        title: "Comment failed",
        description: "We couldn't post your comment right now.",
        variant: "destructive",
      });
      return false;
    }
  };

  return { comments, postComment };
};
