import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PlatformId } from "@/data/platforms";

const STORAGE_KEY = "3in1_recent_platforms_v1";
const MAX_RECENTS = 3;

interface RecentsContextValue {
  recents: PlatformId[];
  addRecent: (id: PlatformId) => void;
  hydrated: boolean;
}

const RecentsContext = createContext<RecentsContextValue>({
  recents: [],
  addRecent: () => {},
  hydrated: false,
});

export function RecentsProvider({ children }: { children: React.ReactNode }) {
  const [recents, setRecents] = useState<PlatformId[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRecents(parsed.slice(0, MAX_RECENTS) as PlatformId[]);
        }
      })
      .catch(() => {
        // Ignore storage errors in Phase 1 local fallback
      })
      .finally(() => {
        if (active) setHydrated(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const addRecent = useCallback((id: PlatformId) => {
    setRecents((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, MAX_RECENTS);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {
        // Ignore storage write errors
      });
      return next;
    });
  }, []);

  return (
    <RecentsContext.Provider value={{ recents, addRecent, hydrated }}>
      {children}
    </RecentsContext.Provider>
  );
}

export function useRecents() {
  return useContext(RecentsContext);
}
