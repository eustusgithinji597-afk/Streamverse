
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { getAuthErrorMessage } from "@/lib/auth-errors";

interface AuthFormProps {
  mode: "login" | "signup";
}

const GoogleIcon = () => (
  <svg className="mr-2 h-4 w-4" role="img" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.5h5.92c-.26 1.48-1.06 2.75-2.31 3.64v3.09h3.96c2.31-2.13 3.64-5.26 3.64-8.98z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.96-3.09c-.98.66-2.23 1.06-3.64 1.06-2.8 0-5.16-1.89-6-4.44H2.04v3.18C3.88 20.62 7.61 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.96 14.74c-.18-.54-.28-1.12-.28-1.74s.1-1.2.28-1.74V7.08H2.04C1.32 8.48.96 10.15.96 12s.36 3.52 1.08 4.92l3.92-3.18z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.52-3.52C17.46.98 14.97 0 12 0 7.61 0 3.88 2.38 2.04 6.26l3.92 3.18c.84-2.55 3.2-4.44 6-4.44z"
    />
  </svg>
);

export default function AuthForm({ mode }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const title = mode === "login" ? "Login" : "Create an account";
  const description =
    mode === "login"
      ? "Enter your email below to login to your account."
      : "Enter your details to create an account.";
      
  const redirectUrl = searchParams.get('redirect') || '/';

  const handleAuthSuccess = () => {
    router.push(redirectUrl);
    toast({
      title: mode === "signup" ? "Account created!" : "Logged in successfully!",
      description: "Welcome to Streamverse.",
    });
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        toast({
            variant: "destructive",
            title: "Missing fields",
            description: "Please enter both email and password.",
        });
        return;
    }
    setIsLoading(true);

    try {
      if (mode === "signup") {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        const user = userCredential.user;
        // Create user document in Firestore
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: user.email?.split("@")[0],
          photoURL: null,
          createdAt: serverTimestamp(),
          authProvider: user.providerData[0]?.providerId || "password",
          preferences: {
            theme: "dark",
            language: "en",
          },
        },
        { merge: true }
      );
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      handleAuthSuccess();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: getAuthErrorMessage(error.code),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // This will create the user document if it doesn't exist,
      // or update it if it does. This is a more robust approach.
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
        authProvider: user.providerData[0]?.providerId || "google.com",
        preferences: {
          theme: "dark",
          language: "en",
        },
      }, { merge: true }); // Use merge to avoid overwriting existing fields unnecessarily

      handleAuthSuccess();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Google Sign-In Error",
        description: getAuthErrorMessage(error.code),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <form onSubmit={handleAuth}>
        <CardContent className="grid gap-4">
          <Button
            variant="outline"
            type="button"
            className="w-full"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            Sign in with Google
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
        
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {mode === "login" ? "Login" : "Create account"}
          </Button>
        </CardContent>
      </form>
      <CardFooter>
        <p className="w-full text-center text-sm text-muted-foreground">
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <Link
            href={mode === "login" ? "/signup" : "/login"}
            className="text-primary hover:underline"
          >
            {mode === "login" ? "Sign up" : "Login"}
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
