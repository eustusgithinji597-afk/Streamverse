import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { requireDb } from './firebase';
import type { User } from 'firebase/auth';

export const createUserProfileDocument = async (user: User) => {
    if (!user) return;

    const db = requireDb();
    const userRef = doc(db, "users", user.uid);
    
    const providerId = user.providerData?.[0]?.providerId || 'password';
    
    await setDoc(
        userRef,
        {
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          authProvider: providerId,
          lastLogin: serverTimestamp(),
          createdAt: serverTimestamp(),
        },
        { merge: true }
    );
};
