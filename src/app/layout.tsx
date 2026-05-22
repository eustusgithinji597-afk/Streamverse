import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/app-context";
import Header from "@/components/layout/header";
import { Toaster } from "@/components/ui/toaster";

const adsenseClientId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID;
const isAdsenseConfigured =
  Boolean(adsenseClientId) && adsenseClientId !== "ca-pub-XXXXXXXXXXXXXXXX";

export const metadata: Metadata = {
  title: "Streamverse",
  description: "Your universe of movies and series.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="fo-verify" content="2440410d-264d-4228-9941-87478caa70b1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
        {isAdsenseConfigured && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="font-body bg-background text-foreground antialiased">
        <AppProvider>
          <div className="relative flex min-h-screen w-full flex-col">
            <Header />
            <main className="flex-1">{children}</main>
          </div>
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
