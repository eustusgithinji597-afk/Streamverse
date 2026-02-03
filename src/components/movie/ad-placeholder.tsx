
import { Card } from "@/components/ui/card";

interface AdPlaceholderProps {
  className?: string;
}

export function AdPlaceholder({ className }: AdPlaceholderProps) {
  return (
    <Card className={`flex h-32 w-full items-center justify-center border-2 border-dashed border-muted bg-muted/30 ${className}`}>
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/50">
          Advertisement
        </p>
        <p className="mt-1 text-sm text-muted-foreground/40">
          Monetize your universe here.
        </p>
      </div>
    </Card>
  );
}
