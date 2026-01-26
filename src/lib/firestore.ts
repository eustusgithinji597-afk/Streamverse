
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Comment, Rating } from "./types";

// --- Comments ---
export const getComments = (
  mediaId: string,
  mediaType: "movie" | "tv",
  callback: (comments: Comment[]) => void
) => {
  const q = query(
    collection(db, "comments"),
    where("mediaId", "==", mediaId),
    where("mediaType", "==", mediaType),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (querySnapshot) => {
    const comments: Comment[] = [];
    querySnapshot.forEach((doc) => {
      comments.push({ id: doc.id, ...doc.data() } as Comment);
    });
    callback(comments);
  });
};

// --- Ratings ---
export const getRatings = (
  mediaId: string,
  mediaType: "movie" | "tv",
  callback: (ratings: Rating[]) => void
) => {
  const q = query(
    collection(db, "ratings"),
    where("mediaId", "==", mediaId),
    where("mediaType", "==", mediaType)
  );

  return onSnapshot(q, (querySnapshot) => {
    const ratings: Rating[] = [];
    querySnapshot.forEach((doc) => {
      ratings.push({ id: doc.id, ...doc.data() } as Rating);
    });
    callback(ratings);
  });
};
