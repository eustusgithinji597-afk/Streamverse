
export default function TermsPage() {
  return (
    <div className="container max-w-4xl py-12">
      <div className="space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
        <p className="text-lg text-muted-foreground">
          Last updated: May 8, 2026
        </p>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold">1. Introduction</h2>
          <p className="text-muted-foreground">
            Streamverse is a movie and television discovery platform that helps you explore titles,
            save favorites, maintain a watchlist, track watch history, rate titles, and participate
            in community discussion. By using Streamverse, you agree to these terms.
          </p>

          <h2 className="text-2xl font-bold">2. Accounts and Access</h2>
          <p className="text-muted-foreground">
            Some features require an account. You are responsible for the accuracy of the account
            information you provide and for activity performed through your account. We may suspend
            access if we detect abuse, fraud, or conduct that puts the service or community at risk.
          </p>

          <h2 className="text-2xl font-bold">3. Content and Data Sources</h2>
          <p className="text-muted-foreground">
            Streamverse uses third-party data sources, including The Movie Database (TMDB), to power
            title information, imagery, and metadata. We do not claim ownership over that source
            material. Availability, accuracy, trailers, and watch-provider listings may change without notice.
          </p>

          <h2 className="text-2xl font-bold">4. Community Features</h2>
          <p className="text-muted-foreground">
            If you post ratings or comments, you are responsible for that content. Do not post
            unlawful, abusive, harassing, defamatory, hateful, infringing, or spam content. We may
            remove content or restrict accounts that violate these rules.
          </p>

          <h2 className="text-2xl font-bold">5. Acceptable Use</h2>
          <p className="text-muted-foreground">
            You agree not to interfere with the service, attempt unauthorized access, reverse engineer
            protected systems, scrape the platform in ways that harm service stability, or use the
            platform to distribute malicious content.
          </p>

          <h2 className="text-2xl font-bold">6. Availability and Changes</h2>
          <p className="text-muted-foreground">
            We may update, improve, limit, or discontinue features at any time. We do not guarantee
            uninterrupted availability, specific metadata accuracy, or continuous access to any title,
            trailer, provider, or account feature.
          </p>

          <h2 className="text-2xl font-bold">7. Disclaimer</h2>
          <p className="text-muted-foreground">
            Streamverse is provided on an &quot;as is&quot; and &quot;as available&quot; basis, without warranties of
            any kind to the fullest extent allowed by law.
          </p>

          <h2 className="text-2xl font-bold">8. Limitation of Liability</h2>
          <p className="text-muted-foreground">
            To the fullest extent permitted by law, Streamverse and its operators will not be liable
            for indirect, incidental, special, consequential, or punitive damages arising from your use
            of the platform.
          </p>

          <h2 className="text-2xl font-bold">9. Contact</h2>
          <p className="text-muted-foreground">
            If you have a legal or policy question about these terms, please contact the operator of
            the Streamverse deployment you are using.
          </p>
        </div>
      </div>
    </div>
  );
}
