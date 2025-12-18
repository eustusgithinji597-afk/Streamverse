
import {
  collection,
  addDoc,
  query,
  where,
  serverTimestamp,
  orderBy,
  onSnapshot,
  doc,
  setDoc,
  deleteDoc,
  getDoc,
  updateDoc
} from "firebase/firestore";
import { db, auth } from "./firebase";
import type { Comment, Rating, WatchHistoryItem, MediaItem, Favorite, WatchlistItem } from "./types";
import { updateProfile, deleteUser } from "firebase/auth";
import type { User } from "firebase/auth";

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

export const addComment = async (
  user: User,
  mediaId: string,
  mediaType: "movie" | "tv",
  comment: string
) => {
  if (!comment.trim()) return;
  await addDoc(collection(db, "comments"), {
    userId: user.uid,
    userDisplayName: user.displayName || user.email,
    userPhotoURL: user.photoURL,
    mediaId,
    mediaType,
    comment,
    createdAt: serverTimestamp(),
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

export const setRating = async (
  userId: string,
  mediaId: string,
  mediaType: "movie" | "tv",
  rating: number
) => {
  const ratingRef = doc(db, "ratings", `${userId}_${mediaId}`);
  await setDoc(ratingRef, {
    userId,
    mediaId,
    mediaType,
    rating,
    createdAt: serverTimestamp(),
  });
};


// --- Watch History ---
export const getWatchHistory = (userId: string, callback: (items: WatchHistoryItem[]) => void) => {
  const q = query(
    collection(db, 'users', userId, 'watchHistory'),
    orderBy('watchedAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const items: WatchHistoryItem[] = [];
    snapshot.forEach(doc => {
      items.push({ id: doc.id, ...doc.data() } as WatchHistoryItem);
    });
    callback(items);
  });
};

export const addToWatchHistory = async (userId: string, mediaItem: MediaItem) => {
  const historyRef = doc(db, 'users', userId, 'watchHistory', String(mediaItem.id));
  await setDoc(historyRef, {
    userId,
    mediaId: mediaItem.id,
    mediaType: mediaItem.media_type,
    watchedAt: serverTimestamp(),
    mediaItem: JSON.parse(JSON.stringify(mediaItem)) // Ensure plain object
  }, { merge: true });
};

// --- Favorites ---
export const getFavorites = (userId: string, callback: (items: Favorite[]) => void) => {
  const q = query(
    collection(db, 'users', userId, 'favorites'),
    orderBy('addedAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const items: Favorite[] = [];
    snapshot.forEach(doc => {
      items.push({ id: doc.id, ...doc.data() } as Favorite);
    });
    callback(items);
  });
}

export const isFavorite = async (userId: string, mediaId: string) => {
  const docRef = doc(db, 'users', userId, 'favorites', mediaId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists();
}

export const toggleFavorite = async (userId: string, mediaItem: MediaItem) => {
  const docRef = doc(db, 'users', userId, 'favorites', String(mediaItem.id));
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    await deleteDoc(docRef);
  } else {
    await setDoc(docRef, {
      userId,
      mediaId: mediaItem.id,
      mediaType: mediaItem.media_type,
      addedAt: serverTimestamp(),
      mediaItem: JSON.parse(JSON.stringify(mediaItem))
    });
  }
}

// --- Watchlist ---
export const getWatchlist = (userId: string, callback: (items: WatchlistItem[]) => void) => {
  const q = query(
    collection(db, 'users', userId, 'watchlist'),
    orderBy('addedAt', 'desc')
  );

  return onSnapshot(q, (snapshot) => {
    const items: WatchlistItem[] = [];
    snapshot.forEach(doc => {
      items.push({ id: doc.id, ...doc.data() } as WatchlistItem);
    });
    callback(items);
  });
}

export const inWatchlist = async (userId: string, mediaId: string) => {
  const docRef = doc(db, 'users', userId, 'watchlist', mediaId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists();
}

export const toggleWatchlist = async (userId: string, mediaItem: MediaItem) => {
  const docRef = doc(db, 'users', userId, 'watchlist', String(mediaItem.id));
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    await deleteDoc(docRef);
  } else {
    await setDoc(docRef, {
      userId,
      mediaId: mediaItem.id,
      mediaType: mediaItem.media_type,
      addedAt: serverTimestamp(),
      mediaItem: JSON.parse(JSON.stringify(mediaItem))
    });
  }
}

// --- User Profile ---

export const updateUserProfile = async (user: User, displayName: string) => {
    // Update Firebase Auth profile
    await updateProfile(user, { displayName });

    // Update Firestore user document
    const userDocRef = doc(db, "users", user.uid);
    await updateDoc(userDocRef, { displayName });
};

export const deleteUserAccount = async (user: User) => {
    // Delete Firestore user document
    const userDocRef = doc(db, "users", user.uid);
    await deleteDoc(userDocRef);
    
    // This is a placeholder for deleting subcollections. In a real app,
    // you would need a Cloud Function to recursively delete subcollections like
    // favorites, watchlist, etc.

    // Delete user from Firebase Auth
    if (auth.currentUser && auth.currentUser.uid === user.uid) {
        await deleteUser(auth.currentUser);
    } else {
        // This case should ideally not happen if the user is deleting their own account
        throw new Error("Cannot delete another user's account.");
    }
};
