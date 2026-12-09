export const STANDARD_WORD_LENGTH = 5;

export function elapsedMinutes(elapsedMs: number): number {
  return Math.max(0, elapsedMs) / 60_000;
}

export function grossWpm(entries: number, elapsedMs: number): number {
  const minutes = elapsedMinutes(elapsedMs);
  if (minutes <= 0 || entries <= 0) return 0;
  return (entries / STANDARD_WORD_LENGTH) / minutes;
}

export function netWpm(correctEntries: number, elapsedMs: number): number {
  const minutes = elapsedMinutes(elapsedMs);
  if (minutes <= 0 || correctEntries <= 0) return 0;
  return (correctEntries / STANDARD_WORD_LENGTH) / minutes;
}

export function keystrokeAccuracy(
  correctEntries: number,
  totalEntries: number,
): number {
  if (totalEntries <= 0) return 0;
  return (correctEntries / totalEntries) * 100;
}

export function finalTextAccuracy(
  correctPositions: number,
  targetLength: number,
): number {
  if (targetLength <= 0) return 0;
  return (correctPositions / targetLength) * 100;
}

export function roundTo(value: number, decimals = 0): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

export function compareGraphemes(
  actual: string,
  expected: string,
  caseSensitive: boolean,
): boolean {
  if (actual === expected) return true;
  if (caseSensitive) return false;
  return actual.toLocaleLowerCase() === expected.toLocaleLowerCase();
}

/** Average net WPM weighted by actual practice time, never by session count. */
export function weightedAverageWpm(
  sessions: Array<{ netWpm: number; durationMs: number }>,
): number {
  const totalMinutes = sessions.reduce(
    (sum, session) => sum + elapsedMinutes(session.durationMs),
    0,
  );
  if (totalMinutes <= 0) return 0;
  const weighted = sessions.reduce(
    (sum, session) =>
      sum + session.netWpm * elapsedMinutes(session.durationMs),
    0,
  );
  return weighted / totalMinutes;
}
