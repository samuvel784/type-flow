"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseSessionTimerOptions {
  /** Countdown length in seconds; null means a stopwatch. */
  limitSeconds: number | null;
  onExpire: () => void;
}

export interface SessionTimer {
  elapsedMs: number;
  remainingMs: number | null;
  isRunning: boolean;
  start: () => void;
  stop: () => void;
  reset: () => void;
  getElapsedMs: () => number;
}

/**
 * Monotonic timer. Display updates are throttled, but durations are always
 * derived from performance.now(), never from the number of callbacks.
 * Time continues while the tab is hidden; the display is resynced on return.
 */
export function useSessionTimer({
  limitSeconds,
  onExpire,
}: UseSessionTimerOptions): SessionTimer {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const startRef = useRef<number | null>(null);
  const expiredRef = useRef(false);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  const getElapsedMs = useCallback(() => {
    if (startRef.current === null) return 0;
    return Math.max(0, performance.now() - startRef.current);
  }, []);

  const start = useCallback(() => {
    if (startRef.current !== null) return;
    startRef.current = performance.now();
    expiredRef.current = false;
    setElapsedMs(0);
    setIsRunning(true);
  }, []);

  const stop = useCallback(() => {
    setElapsedMs(getElapsedMs());
    setIsRunning(false);
  }, [getElapsedMs]);

  const reset = useCallback(() => {
    startRef.current = null;
    expiredRef.current = false;
    setElapsedMs(0);
    setIsRunning(false);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      const elapsed = getElapsedMs();
      setElapsedMs(elapsed);

      if (
        limitSeconds !== null &&
        elapsed >= limitSeconds * 1000 &&
        !expiredRef.current
      ) {
        expiredRef.current = true;
        setIsRunning(false);
        onExpireRef.current();
      }
    };

    tick();
    const interval = window.setInterval(tick, 100);
    const onVisibilityChange = () => tick();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [getElapsedMs, isRunning, limitSeconds]);

  const remainingMs =
    limitSeconds === null
      ? null
      : Math.max(0, limitSeconds * 1000 - elapsedMs);

  return {
    elapsedMs,
    remainingMs,
    isRunning,
    start,
    stop,
    reset,
    getElapsedMs,
  };
}
