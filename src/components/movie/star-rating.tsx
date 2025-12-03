
'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  count?: number;
  value?: number;
  onChange?: (rating: number) => void;
  size?: number;
  className?: string;
  readOnly?: boolean;
}

export function StarRating({
  count = 10,
  value = 0,
  onChange,
  size = 24,
  className,
  readOnly = false,
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | undefined>(undefined);

  const stars = Array.from({ length: count }, (_, i) => i + 1);

  const handleClick = (rating: number) => {
    if (!readOnly && onChange) {
      onChange(rating);
    }
  };

  const handleMouseMove = (rating: number) => {
    if (!readOnly) {
      setHoverValue(rating);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverValue(undefined);
    }
  };

  return (
    <div
      className={cn('flex items-center gap-1', !readOnly && 'cursor-pointer', className)}
      onMouseLeave={handleMouseLeave}
    >
      {stars.map((starValue) => (
        <Star
          key={starValue}
          size={size}
          className={cn(
            'transition-colors',
            (hoverValue || value) >= starValue
              ? 'text-yellow-400 fill-yellow-400'
              : 'text-muted-foreground/50'
          )}
          onClick={() => handleClick(starValue)}
          onMouseMove={() => handleMouseMove(starValue)}
        />
      ))}
    </div>
  );
}
