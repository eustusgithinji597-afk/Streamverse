"use client";

import { useApp } from "@/context/app-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function ProfilePage() {
  const { user, loading } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login?redirect=/profile");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const userInitial = user.email ? user.email.charAt(0).toUpperCase() : "?";

  return (
    <div className="container max-w-screen-lg py-12">
      <h1 className="mb-8 text-3xl font-bold">My Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src={user.photoURL ?? ""}
                alt={user.displayName ?? ""}
              />
              <AvatarFallback className="text-3xl">
                {userInitial}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-semibold">
                {user.displayName ?? user.email?.split('@')[0] ?? "Anonymous User"}
              </h2>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="displayName">Display Name</Label>
            <div className="flex items-center gap-2">
              <div
                id="displayName"
                className="flex h-10 w-full items-center rounded-md border border-input bg-background/50 px-3 py-2 text-sm"
              >
                {user.displayName ?? "Not set"}
              </div>
              <Button variant="outline" disabled>
                Edit
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div
              id="email"
              className="flex h-10 w-full items-center rounded-md border border-input bg-background/50 px-3 py-2 text-sm"
            >
              {user.email}
            </div>
          </div>

          <div className="pt-4">
            <Button variant="destructive" disabled>
              Delete Account
            </Button>
            <p className="mt-2 text-xs text-muted-foreground">
              This action is irreversible and will delete all your data.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
