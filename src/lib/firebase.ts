
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBXp5kzshbWMGxvDCHD8aib3oWVAPDiMeg",
  authDomain: "studio-6861674746-747cb.firebaseapp.com",
  projectId: "studio-6861674746-747cb",
  storageBucket: "studio-6861674746-747cb.firebasestorage.app",
  messagingSenderId: "521010108578",
  appId: "1:521010108578:web:ad97fc976be98a31fb5ffb",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

// Set persistence
if (typeof window !== 'undefined') {
  setPersistence(auth, browserLocalPersistence)
    .catch((error) => {
      console.error("Error setting persistence: ", error);
    });
}

export { app, auth, db, storage, googleProvider };
