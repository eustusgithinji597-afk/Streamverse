import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  setDoc,
  deleteDoc,
  serverTimestamp,
  addDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Comment, Rating, MediaItem } from "./types";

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

// --- Favorites ---
export const toggleFavoriteDoc = async (userId: string, item: MediaItem) => {
  const mediaIdStr = String(item.id);
  const favRef = doc(db, "users", userId, "favorites", mediaIdStr);
  
  // In a real app we might check existence first, but for simplicity:
  // This logic is usually handled in the hook to know if we should add or delete.
};

export const addFavorite = (userId: string, item: MediaItem) => {
  const mediaIdStr = String(item.id);
  const favRef = doc(db, "users", userId, "favorites", mediaIdStr);
  setDoc(favRef, {
    mediaId: item.id,
    mediaType: item.media_type,
    mediaItem: item,
    addedAt: serverTimestamp(),
  });
};

export const removeFavorite = (userId: string, mediaId: number) => {
  const favRef = doc(db, "users", userId, "favorites", String(mediaId));
  deleteDoc(favRef);
};

// --- Watchlist ---
export const addWatchlist = (userId: string, item: MediaItem) => {
  const mediaIdStr = String(item.id);
  const ref = doc(db, "users", userId, "watchlist", mediaIdStr);
  setDoc(ref, {
    mediaId: item.id,
    mediaType: item.media_type,
    mediaItem: item,
    addedAt: serverTimestamp(),
  });
};

export const removeWatchlist = (userId: string, mediaId: number) => {
  const ref = doc(db, "users", userId, "watchlist", String(mediaId));
  deleteDoc(ref);
};

// --- Watch History ---
export const addToHistory = (userId: string, item: MediaItem) => {
  const historyRef = collection(db, "users", userId, "history");
  addDoc(historyRef, {
    mediaId: item.id,
    mediaType: item.media_type,
    mediaItem: item,
    watchedAt: serverTimestamp(),
  });
};
