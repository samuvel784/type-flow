"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SessionResult } from "@/lib/typing/session";
import { createEmptyProgress, type Preferences, type Progress } from "./schema";
import {
  addSessionToProgress,
  clearProgress,
  clearPreferencesOnly,
  loadProgress,
  saveProgress,
} from "./storage";

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(createEmptyProgress);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(progress);

  useEffect(() => {
    // Progress lives in localStorage, which is only available after hydration.
    const stored = loadProgress();
    ref.current = stored;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(stored);
    setLoaded(true);
  }, []);

  const commit = useCallback((next: Progress): boolean => {
    ref.current = next;
    setProgress(next);
    return saveProgress(next);
  }, []);

  const addSession = useCallback(
    (result: SessionResult): boolean => {
      const current = ref.current;
      const next = addSessionToProgress(current, result);
      if (next === current) return false;
      return commit(next);
    },
    [commit],
  );

  const updatePreferences = useCallback(
    (preferences: Partial<Preferences>) => {
      commit({
        ...ref.current,
        preferences: { ...ref.current.preferences, ...preferences },
        updatedAt: Date.now(),
      });
    },
    [commit],
  );

  const deleteAll = useCallback(() => {
    clearProgress();
    const empty = createEmptyProgress();
    ref.current = empty;
    setProgress(empty);
  }, []);

  const resetJourney = useCallback(() => {
    commit({
      ...ref.current,
      sessions: [],
      updatedAt: Date.now(),
    });
  }, [commit]);

  const resetPreferences = useCallback(() => {
    commit(clearPreferencesOnly(ref.current));
  }, [commit]);

  return {
    progress,
    loaded,
    addSession,
    updatePreferences,
    deleteAll,
    resetJourney,
    resetPreferences,
    reload: () => {
      const stored = loadProgress();
      ref.current = stored;
      setProgress(stored);
    },
    replaceProgress: (next: Progress) => commit(next),
  };
}
