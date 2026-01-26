
"use client";

import { auth, db } from "@/lib/firebase";
import type { User } from "firebase/auth";
import { onAuthStateChanged, getRedirectResult } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { createContext, useContext, type ReactNode, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { getAuthErrorMessage } from "@/lib/auth-errors";


interface AppContextType {
  user: User | null;
  loading: boolean;
}

const AppContext = createContext<AppContextType>({
  user: null,
  loading: true,
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Handle the redirect result from Google sign-in
    const handleRedirectResult = async () => {
      try {
        const result = await getRedirectResult(auth);
        if (result) {
          // User has successfully signed in.
          const user = result.user;
          const userRef = doc(db, "users", user.uid);
          await setDoc(
            userRef,
            {
              displayName: user.displayName,
              email: user.email,
              photoURL: user.photoURL,
              authProvider: user.providerData[0]?.providerId || 'google.com',
              lastLogin: serverTimestamp(),
            },
            { merge: true }
          );

          toast({
            title: "Signed In!",
            description: `Welcome back, ${user.displayName}!`,
          });
          router.push("/");
        }
      } catch (error: any) {
        console.error("Error during sign-in redirect:", error);
        toast({
          variant: "destructive",
          title: "Sign-in Failed",
          description: getAuthErrorMessage(error.code),
        });
      }
    };
    
    handleRedirectResult();

    // Listener for auth state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });


    return () => unsubscribe();
  }, [router, toast]);
  
  return (
    <AppContext.Provider value={{ user, loading }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
