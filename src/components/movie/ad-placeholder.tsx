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
      const ads = window.adsbygoogle ?? [];
      window.adsbygoogle = ads;
      ads.push({});
    } catch {
      // Silence errors if AdSense script isn't loaded yet or blocked
    }
  }, [isConfigured]);

  if (!isConfigured) {
    return null;
  }

  return (
    <Card className={`flex min-h-32 w-full flex-col items-center justify-center border-2 border-dashed border-muted bg-muted/30 overflow-hidden ${className}`}>
      <div className="w-full text-center py-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/30">
          Advertisement
        </p>
      </div>
      <div className="w-full adsbygoogle-container">
        <ins
          className="adsbygoogle"
          data-ad-client={adClient}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </Card>
  );
}
