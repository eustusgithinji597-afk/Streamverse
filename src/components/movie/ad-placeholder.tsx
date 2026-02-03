'use client';

import { useEffect } from 'react';
import { Card } from "@/components/ui/card";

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
  adSlot = "1234567890", 
  adClient = "ca-pub-XXXXXXXXXXXXXXXX" 
}: AdPlaceholderProps) {
  
  useEffect(() => {
    try {
      // Trigger AdSense to fill the container
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      // Silence errors if AdSense script isn't loaded yet or blocked
    }
  }, []);

  return (
    <Card className={`flex min-h-32 w-full flex-col items-center justify-center border-2 border-dashed border-muted bg-muted/30 overflow-hidden ${className}`}>
      <div className="w-full text-center py-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/30">
          Advertisement
        </p>
      </div>
      
      {/* AdSense Unit */}
      <div className="w-full">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={adClient}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>

      {/* Fallback info visible only if no ad is served and in development */}
      <div className="pb-4 text-center">
        <p className="text-xs text-muted-foreground/20 italic">
          Ad unit container ready
        </p>
      </div>
    </Card>
  );
}
