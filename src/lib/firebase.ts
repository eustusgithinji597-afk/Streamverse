import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';

import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  GoogleAuthProvider,
  type Auth,
} from 'firebase/auth';

import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const requiredConfig = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.appId,
];

const hasFirebaseConfig = requiredConfig.every(
  (value) => value && !value.startsWith("YOUR_")
);

// Prevent multiple Firebase instances (important for Next.js hot reload)
const app: FirebaseApp | null = hasFirebaseConfig
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

// Services
export const auth: Auth | null = app ? getAuth(app) : null;
export const db: Firestore | null = app ? getFirestore(app) : null;
export const storage: FirebaseStorage | null = app ? getStorage(app) : null;

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Always show account selector
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

// Persistence (client-side only)
if (typeof window !== 'undefined' && auth) {
  setPersistence(auth, browserLocalPersistence).catch((error) => {
    console.error('Persistence error:', error);
  });
}

export function requireAuth() {
  if (!auth) {
    throw new Error("Firebase auth is not configured.");
  }

  return auth;
}

export function requireDb() {
  if (!db) {
    throw new Error("Firebase Firestore is not configured.");
  }

  return db;
}

export default app;
