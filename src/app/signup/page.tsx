import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SignupPage() {
  return (
    <div className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12 text-center">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Sign up has moved</h1>
        <p className="text-muted-foreground">
          To create an account or sign in, please visit our login page.
        </p>
        <Button asChild>
            <Link href="/login">
                Go to Login
            </Link>
        </Button>
      </div>
    </div>
  );
}
