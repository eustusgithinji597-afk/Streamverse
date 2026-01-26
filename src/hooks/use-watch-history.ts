
"use client";

import { useState } from 'react';
import type { WatchHistoryItem } from '@/lib/types';

export function useWatchHistory() {
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  return { history, loading };
}
