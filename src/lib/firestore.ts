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

const noopUnsubscribe = () => {};

// --- Comments ---
export const getComments = (
  mediaId: string,
  mediaType: "movie" | "tv",
  callback: (comments: Comment[]) => void
) => {
  if (!db) {
    callback([]);
    return noopUnsubscribe;
  }

  const q = query(
    collection(db, "comments"),
    where("mediaId", "==", mediaId),
    where("mediaType", "==", mediaType),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (querySnapshot: any) => {
    const comments: Comment[] = [];
    querySnapshot.forEach((doc: any) => {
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
  if (!db) {
    callback([]);
    return noopUnsubscribe;
  }

  const q = query(
    collection(db, "ratings"),
    where("mediaId", "==", mediaId),
    where("mediaType", "==", mediaType)
  );

  return onSnapshot(q, (querySnapshot: any) => {
    const ratings: Rating[] = [];
    querySnapshot.forEach((doc: any) => {
      ratings.push({ id: doc.id, ...doc.data() } as Rating);
    });
    callback(ratings);
  });
};

export const upsertRating = (
  userId: string,
  mediaId: string,
  mediaType: "movie" | "tv",
  rating: number
) => {
  if (!db) {
    return Promise.resolve();
  }

  const ratingRef = doc(db, "ratings", `${userId}_${mediaType}_${mediaId}`);
  return setDoc(
    ratingRef,
    {
      userId,
      mediaId,
      mediaType,
      rating,
      createdAt: serverTimestamp(),
    },
    { merge: true }
  );
};

export const addComment = (
  userId: string,
  userDisplayName: string,
  userPhotoURL: string | null,
  mediaId: string,
  mediaType: "movie" | "tv",
  comment: string
) => {
  if (!db) {
    return Promise.resolve();
  }

  const commentsRef = collection(db, "comments");
  return addDoc(commentsRef, {
    userId,
    userDisplayName,
    userPhotoURL,
    mediaId,
    mediaType,
    comment,
    createdAt: serverTimestamp(),
  });
};

// --- Favorites ---
export const toggleFavoriteDoc = async (userId: string, item: MediaItem) => {
  if (!db) return;

  void userId;
  void item;
  
  // In a real app we might check existence first, but for simplicity:
  // This logic is usually handled in the hook to know if we should add or delete.
};

export const addFavorite = (userId: string, item: MediaItem) => {
  if (!db) {
    return Promise.resolve();
  }

  const mediaIdStr = String(item.id);
  const favRef = doc(db, "users", userId, "favorites", mediaIdStr);
  return setDoc(favRef, {
    mediaId: item.id,
    mediaType: item.media_type,
    mediaItem: item,
    addedAt: serverTimestamp(),
  });
};

export const removeFavorite = (userId: string, mediaId: number) => {
  if (!db) {
    return Promise.resolve();
  }

  const favRef = doc(db, "users", userId, "favorites", String(mediaId));
  return deleteDoc(favRef);
};

// --- Watchlist ---
export const addWatchlist = (userId: string, item: MediaItem) => {
  if (!db) {
    return Promise.resolve();
  }

  const mediaIdStr = String(item.id);
  const ref = doc(db, "users", userId, "watchlist", mediaIdStr);
  return setDoc(ref, {
    mediaId: item.id,
    mediaType: item.media_type,
    mediaItem: item,
    addedAt: serverTimestamp(),
  });
};

export const removeWatchlist = (userId: string, mediaId: number) => {
  if (!db) {
    return Promise.resolve();
  }

  const ref = doc(db, "users", userId, "watchlist", String(mediaId));
  return deleteDoc(ref);
};

// --- Watch History ---
export const addToHistory = (userId: string, item: MediaItem) => {
  if (!db) {
    return Promise.resolve();
  }

  const historyRef = collection(db, "users", userId, "history");
  return addDoc(historyRef, {
    mediaId: item.id,
    mediaType: item.media_type,
    mediaItem: item,
    watchedAt: serverTimestamp(),
  });
};
