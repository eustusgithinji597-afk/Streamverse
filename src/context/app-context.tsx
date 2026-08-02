"use client";

import { createContext, useContext, type ReactNode } from "react";

interface AppContextType {
  user: null;
  loading: false;
}

const AppContext = createContext<AppContextType>({
  user: null,
  loading: false,
});

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <AppContext.Provider value={{ user: null, loading: false }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
