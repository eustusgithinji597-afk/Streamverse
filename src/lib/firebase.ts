import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';

import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  GoogleAuthProvider,
  type Auth,
} from 'firebase/auth';

import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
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

type FirebaseServices = {
  app: FirebaseApp | null;
  auth: Auth | null;
  db: Firestore | null;
  storage: FirebaseStorage | null;
  analytics: Analytics | null;
};

function initializeFirebaseServices(): FirebaseServices {
  if (!hasFirebaseConfig) {
    return { app: null, auth: null, db: null, storage: null, analytics: null };
  }

  try {
    // Prevent multiple Firebase instances (important for Next.js hot reload)
    const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

    return {
      app,
      auth: getAuth(app),
      db: getFirestore(app),
      storage: getStorage(app),
      analytics: null,
    };
  } catch (error) {
    console.warn(
      "Firebase is not configured correctly. Auth and Firestore features are disabled.",
      error
    );

    return { app: null, auth: null, db: null, storage: null, analytics: null };
  }
}

const services = initializeFirebaseServices();

export const app = services.app;
export const auth = services.auth;
export const db = services.db;
export const storage = services.storage;
export let analytics = services.analytics;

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

  isSupported()
    .then((supported) => {
      if (supported && app) {
        analytics = getAnalytics(app);
      }
    })
    .catch((error) => {
      console.warn("Firebase Analytics is not available.", error);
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
