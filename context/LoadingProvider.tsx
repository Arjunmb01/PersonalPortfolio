"use client";

import {
  PropsWithChildren,
  useEffect,
  useMemo,
  useState,
  createContext,
  useContext,
} from "react";
import Loading from "@/components/cloned/Loading";
import { initialFX } from "@/components/cloned/utils/initialFX";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}
const LoadingContext = createContext<LoadingType | null>(null);

export function LoadingProvider({ children }: PropsWithChildren) {
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState(0);
  const value = useMemo(
    () => ({ isLoading, setIsLoading, setLoading }),
    [isLoading],
  );
  useEffect(() => {
    const skip =
      window.innerWidth <= 1024 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fallback = setTimeout(() => setIsLoading(false), skip ? 0 : 6000);
    return () => clearTimeout(fallback);
  }, []);
  useEffect(() => {
    if (!isLoading) return initialFX();
  }, [isLoading]);
  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body" id="main-content" aria-busy={isLoading}>
        {children}
      </main>
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context)
    throw new Error("useLoading must be used within a LoadingProvider");
  return context;
}
