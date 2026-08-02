"use client";

import { useState, useEffect } from "react";
import type { WatchHistoryItem } from "@/lib/types";

const STORAGE_KEY = "streamverse_history";

function getHistory(): WatchHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(list: WatchHistoryItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function useWatchHistory() {
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setHistory(getHistory());
    setLoading(false);
  }, []);

  return { history, loading };
}
