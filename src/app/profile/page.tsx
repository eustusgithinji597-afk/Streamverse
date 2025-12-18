
"use client";

import { useApp } from "@/context/app-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { updateUserProfile, deleteUserAccount } from "@/lib/firestore";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { auth } from "@/lib/firebase";
import { reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";

export default function ProfilePage() {
  const { user, loading } = useApp();
  const router = useRouter();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [passwordForDelete, setPasswordForDelete] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login?redirect=/profile");
    }
    if (user) {
      setDisplayName(user.displayName ?? user.email?.split('@')[0] ?? "");
    }
  }, [user, loading, router]);

  const handleSaveDisplayName = async () => {
    if (!user || !displayName.trim()) return;

    setIsSaving(true);
    try {
      await updateUserProfile(user, displayName);
      toast({
        title: "Success",
        description: "Your display name has been updated.",
      });
      setIsEditingName(false);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error updating profile",
        description: error.message,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
     if (!user || !passwordForDelete) {
        toast({ variant: "destructive", title: "Password required", description: "Please enter your password to delete your account." });
        return;
    }
    
    setIsDeleting(true);

    try {
      const credential = EmailAuthProvider.credential(user.email!, passwordForDelete);
      await reauthenticateWithCredential(auth.currentUser!, credential);
      await deleteUserAccount(user);
      
      toast({
        title: "Account Deleted",
        description: "Your account has been permanently deleted.",
      });
      router.push('/');
      router.refresh(); // To ensure user state is cleared everywhere
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Error deleting account",
        description: error.code === 'auth/wrong-password' ? 'Incorrect password. Please try again.' : error.message,
      });
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const userInitial = displayName ? displayName.charAt(0).toUpperCase() : "?";

  return (
    <div className="container max-w-screen-lg py-12">
      <h1 className="mb-8 text-3xl font-bold">My Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>View and edit your account details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src={user.photoURL ?? ""}
                alt={displayName ?? ""}
              />
              <AvatarFallback className="text-3xl">
                {userInitial}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-semibold">
                {displayName}
              </h2>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="displayName">Display Name</Label>
            <div className="flex items-center gap-2">
               {isEditingName ? (
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  disabled={isSaving}
                />
              ) : (
                <div
                  id="displayName"
                  className="flex h-10 w-full items-center rounded-md border border-input bg-background/50 px-3 py-2 text-sm"
                >
                  {displayName}
                </div>
              )}
              {isEditingName ? (
                 <Button onClick={handleSaveDisplayName} disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Save
                </Button>
              ) : (
                <Button variant="outline" onClick={() => setIsEditingName(true)}>
                  Edit
                </Button>
              )}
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

          <div className="pt-4 border-t border-destructive/20">
             <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete Account</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your
                    account and remove your data from our servers. To confirm, please enter your password.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                 <div className="grid gap-2 py-2">
                    <Label htmlFor="password-delete" className="sr-only">Password</Label>
                    <Input 
                        id="password-delete"
                        type="password"
                        placeholder="Enter your password"
                        value={passwordForDelete}
                        onChange={(e) => setPasswordForDelete(e.target.value)}
                    />
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction asChild>
                    <Button variant="destructive" onClick={handleDeleteAccount} disabled={isDeleting || !passwordForDelete}>
                       {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Delete Account
                    </Button>
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <p className="mt-2 text-xs text-muted-foreground">
              This action is irreversible and will delete all your data.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
