'use client';

import { auth, googleProvider, db } from '@/lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getAuthErrorMessage } from '@/lib/auth-errors';

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // This is a good place to create a user document in Firestore if it doesn't exist
      const userRef = doc(db, 'users', user.uid);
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
        title: 'Signed In!',
        description: `Welcome back, ${user.displayName}!`,
      });
      router.push('/');
    } catch (error: any) {
      console.error('Error during sign-in:', error);
      toast({
        variant: 'destructive',
        title: 'Sign-in Failed',
        description: getAuthErrorMessage(error.code),
      });
    }
  };

  return (
    <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back
          </h1>
          <p className="text-sm text-muted-foreground">
            Sign in with Google to access your favorites and watchlist.
          </p>
        </div>

        <Button variant="outline" type="button" onClick={handleGoogleSignIn}>
          <svg
            className="mr-2 h-4 w-4"
            aria-hidden="true"
            focusable="false"
            data-prefix="fab"
            data-icon="google"
            role="img"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 488 512"
          >
            <path
              fill="currentColor"
              d="M488 261.8C488 403.3 381.5 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.4 58.2L358.6 126.3c-20.1-19.2-47.9-31-78.6-31-62.3 0-113.5 51.6-113.5 115.2s51.2 115.2 113.5 115.2c71.2 0 98.2-53.2 102.3-78.1H248v-65.4h239.2c1.2 12.8 2.6 25.4 2.6 42.4z"
            ></path>
          </svg>
          Sign in with Google
        </Button>

        <p className="px-8 text-center text-sm text-muted-foreground">
          By clicking continue, you agree to our{' '}
          <a
            href="/terms"
            className="underline underline-offset-4 hover:text-primary"
          >
            Terms of Service
          </a>{' '}
          and{' '}
          <a
            href="/privacy"
            className="underline underline-offset-4 hover:text-primary"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}
