
export default function PrivacyPage() {
  return (
    <div className="container max-w-4xl py-12">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-lg text-muted-foreground">
          Last updated: May 8, 2026
        </p>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">1. Information We Collect</h2>
          <p className="text-muted-foreground">
            When you create or use a Streamverse account, we may collect your display name, email
            address, profile photo, authentication provider, favorites, watchlist items, watch history,
            ratings, and comments.
          </p>

          <h2 className="text-2xl font-bold">2. How We Use Your Information</h2>
          <p className="text-muted-foreground">
            We use this information to authenticate you, personalize your dashboard, save your content,
            power community features, and improve the platform experience. We do not sell your personal
            information.
          </p>

          <h2 className="text-2xl font-bold">3. Data Storage</h2>
          <p className="text-muted-foreground">
            Account and activity data are stored in Firebase services configured for the application.
            Access to personal collection data is restricted by application rules so users can only
            read and write their own private library documents.
          </p>

          <h2 className="text-2xl font-bold">4. Public and Shared Content</h2>
          <p className="text-muted-foreground">
            Ratings and comments may be visible to other users of the platform. When you participate
            in those features, your display name and profile image may be shown alongside your content.
          </p>

          <h2 className="text-2xl font-bold">5. Third-Party Services</h2>
          <p className="text-muted-foreground">
            Streamverse relies on third-party services such as Firebase for authentication and storage,
            Google for sign-in, YouTube for trailer playback, and TMDB for entertainment metadata.
            Those services may process data according to their own privacy terms.
          </p>

          <h2 className="text-2xl font-bold">6. Your Choices</h2>
          <p className="text-muted-foreground">
            You can stop using the platform at any time and avoid posting public comments or ratings if
            you do not want them associated with your account identity inside the app.
          </p>

          <h2 className="text-2xl font-bold">7. Policy Updates</h2>
          <p className="text-muted-foreground">
            We may update this policy as the platform evolves. Material changes will be reflected by
            updating the date at the top of this page.
          </p>
        </div>
      </div>
    </div>
  );
}
