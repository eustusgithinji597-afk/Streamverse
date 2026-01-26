
"use client";

import type { User } from "firebase/auth";
import { createContext, useContext, type ReactNode } from "react";

interface AppContextType {
  user: User | null;
  loading: boolean;
}

const AppContext = createContext<AppContextType>({
  user: null,
  loading: false, // Set loading to false as we are not fetching auth state anymore
});

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <AppContext.Provider value={{ user: null, loading: false }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
