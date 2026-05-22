'use client';

import { useEffect } from 'react';
import { Card } from "@/components/ui/card";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdPlaceholderProps {
  className?: string;
  adSlot?: string;
  adClient?: string;
}

/**
 * AdPlaceholder - A flexible component for displaying advertisements.
 * By default, it shows a placeholder, but it's configured to work with Google AdSense.
 * 
 * @param adSlot - The AdSense slot ID.
 * @param adClient - Your AdSense Publisher ID (ca-pub-...).
 */
export function AdPlaceholder({ 
  className, 
  adSlot = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_SLOT_ID,
  adClient = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID,
}: AdPlaceholderProps) {
  const isConfigured =
    Boolean(adClient) &&
    Boolean(adSlot) &&
    adClient !== "ca-pub-XXXXXXXXXXXXXXXX" &&
    adSlot !== "1234567890";
  
  useEffect(() => {
    if (!isConfigured) return;

    try {
      // Trigger AdSense to fill the container
      const ads = window.adsbygoogle ?? [];
      window.adsbygoogle = ads;
      ads.push({});
    } catch {
      // Silence errors if AdSense script isn't loaded yet or blocked
    }
  }, [isConfigured]);

  return (
    <Card className={`flex min-h-32 w-full flex-col items-center justify-center border-2 border-dashed border-muted bg-muted/30 overflow-hidden ${className}`}>
      <div className="w-full text-center py-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/30">
          Advertisement
        </p>
      </div>
      
      {isConfigured ? (
        <div className="w-full adsbygoogle-container">
          <ins
            className="adsbygoogle"
            data-ad-client={adClient}
            data-ad-slot={adSlot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div className="flex min-h-24 w-full items-center justify-center px-4 text-center text-xs text-muted-foreground/40">
          AdSense is not configured.
        </div>
      )}

      {/* Fallback info visible only if no ad is served and in development */}
      <div className="pb-4 text-center">
        <p className="text-xs text-muted-foreground/20 italic">
          {isConfigured ? "Ad unit container ready" : "Set AdSense env vars to enable ads"}
        </p>
      </div>
    </Card>
  );
}
