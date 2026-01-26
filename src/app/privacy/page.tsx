
export default function PrivacyPage() {
  return (
    <div className="container max-w-4xl py-12">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-lg text-muted-foreground">
          Last updated: July 29, 2024
        </p>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">1. Information We Collect</h2>
          <p className="text-muted-foreground">
            When you sign in with a third-party provider like Google, we may collect your name, email address, and profile picture. This is a placeholder document.
          </p>

          <h2 className="text-2xl font-bold">2. How We Use Your Information</h2>
          <p className="text-muted-foreground">
            The information we collect is used solely for the purpose of providing and improving the application experience. We do not sell or share your personal information with third parties.
          </p>

           <h2 className="text-2xl font-bold">3. Data Storage</h2>
          <p className="text-muted-foreground">
            Your user information is stored securely in our Firebase database.
          </p>
        </div>
      </div>
    </div>
  );
}
