import {
  finalTextAccuracy,
  grossWpm,
  keystrokeAccuracy,
  netWpm,
} from "./metrics";
import { compareGraphemes } from "./metrics";
import { normalizeInput, toGraphemes } from "./segment";

export type SessionStatus = "in_progress" | "completed" | "time_expired" | "abandoned";
export type SessionMode = "curriculum" | "free" | "custom";

export interface SessionOptions {
  caseSensitive: boolean;
  strictMode: boolean;
}

export interface SessionState {
  target: string[];
  input: string[];
  entries: number;
  correctEntries: number;
  incorrectEntries: number;
  /** Every wrong attempt, counted per position. Correcting does not erase it. */
  mistakeCounts: Record<number, number>;
  startedAt: number | null;
  status: SessionStatus;
}

export interface ApplyResult {
  state: SessionState;
  blocked: boolean;
}

export function createSessionState(targetText: string): SessionState {
  return {
    target: toGraphemes(normalizeInput(targetText)),
    input: [],
    entries: 0,
    correctEntries: 0,
    incorrectEntries: 0,
    mistakeCounts: {},
    startedAt: null,
    status: "in_progress",
  };
}

function commonPrefix(a: string[], b: string[]): number {
  const limit = Math.min(a.length, b.length);
  let index = 0;
  while (index < limit && a[index] === b[index]) index += 1;
  return index;
}

function commonSuffix(a: string[], b: string[], prefix: number): number {
  const limit = Math.min(a.length, b.length) - prefix;
  let length = 0;
  while (
    length < limit &&
    a[a.length - 1 - length] === b[b.length - 1 - length]
  ) {
    length += 1;
  }
  return length;
}

/**
 * Apply a complete input value (the textarea's next value) to the session.
 * Inserted graphemes are counted as entry events; deletions never are.
 */
export function applyInput(
  state: SessionState,
  nextValue: string,
  options: SessionOptions,
  now = Date.now(),
): ApplyResult {
  if (state.status !== "in_progress") return { state, blocked: true };

  const next = toGraphemes(normalizeInput(nextValue));

  if (next.length > state.target.length) {
    return { state, blocked: true };
  }

  const previous = state.input;
  if (options.strictMode && next.length < previous.length) {
    return { state, blocked: true };
  }

  const prefix = commonPrefix(previous, next);
  const suffix = commonSuffix(previous, next, prefix);
  const inserted = next.slice(prefix, next.length - suffix);

  let entries = state.entries;
  let correctEntries = state.correctEntries;
  let incorrectEntries = state.incorrectEntries;
  const mistakeCounts = { ...state.mistakeCounts };

  inserted.forEach((grapheme, offset) => {
    const position = prefix + offset;
    const expected = state.target[position];
    if (expected === undefined) return;
    entries += 1;
    if (compareGraphemes(grapheme, expected, options.caseSensitive)) {
      correctEntries += 1;
    } else {
      incorrectEntries += 1;
      mistakeCounts[position] = (mistakeCounts[position] ?? 0) + 1;
    }
  });

  const startedAt =
    state.startedAt ?? (inserted.length > 0 ? now : state.startedAt);

  const completed =
    next.length === state.target.length && state.target.length > 0;

  return {
    state: {
      ...state,
      input: next,
      entries,
      correctEntries,
      incorrectEntries,
      mistakeCounts,
      startedAt,
      status: completed ? "completed" : "in_progress",
    },
    blocked: false,
  };
}

export function countCorrectPositions(
  state: SessionState,
  caseSensitive: boolean,
): number {
  return state.input.reduce((count, grapheme, index) => {
    const expected = state.target[index];
    if (expected === undefined) return count;
    return compareGraphemes(grapheme, expected, caseSensitive) ? count + 1 : count;
  }, 0);
}

export interface LiveMetrics {
  correctPositions: number;
  targetLength: number;
  progressPercent: number;
  grossWpm: number;
  netWpm: number;
  keystrokeAccuracy: number;
  finalTextAccuracy: number;
  mistakes: number;
  correctedMistakes: number;
  uncorrectedMistakes: number;
}

export function getLiveMetrics(
  state: SessionState,
  elapsedMs: number,
  caseSensitive: boolean,
): LiveMetrics {
  const correctPositions = countCorrectPositions(state, caseSensitive);
  const targetLength = state.target.length;

  let correctedMistakes = 0;
  let uncorrectedMistakes = 0;
  for (const [key, count] of Object.entries(state.mistakeCounts)) {
    const position = Number(key);
    const actual = state.input[position];
    const expected = state.target[position];
    const isCorrect =
      actual !== undefined &&
      expected !== undefined &&
      compareGraphemes(actual, expected, caseSensitive);
    if (isCorrect) correctedMistakes += count;
    else uncorrectedMistakes += count;
  }

  return {
    correctPositions,
    targetLength,
    progressPercent: targetLength > 0 ? (state.input.length / targetLength) * 100 : 0,
    grossWpm: grossWpm(state.entries, elapsedMs),
    netWpm: netWpm(state.correctEntries, elapsedMs),
    keystrokeAccuracy: keystrokeAccuracy(state.correctEntries, state.entries),
    finalTextAccuracy: finalTextAccuracy(correctPositions, targetLength),
    mistakes: state.incorrectEntries,
    correctedMistakes,
    uncorrectedMistakes,
  };
}

export interface SessionResult {
  id: string;
  sessionMode: SessionMode;
  challengeSlug: string | null;
  challengeTitle: string | null;
  stageId: number | null;
  status: Exclude<SessionStatus, "in_progress" | "abandoned">;
  startedAt: number;
  endedAt: number;
  durationMs: number;
  targetCharacterCount: number;
  enteredCharacterCount: number;
  correctEntryEvents: number;
  incorrectEntryEvents: number;
  correctedMistakes: number;
  uncorrectedMistakes: number;
  grossWpm: number;
  netWpm: number;
  keystrokeAccuracy: number;
  finalTextAccuracy: number;
  strictMode: boolean;
  caseSensitive: boolean;
}

export interface BuildResultInput {
  sessionMode: SessionMode;
  challengeSlug?: string | null;
  challengeTitle?: string | null;
  stageId?: number | null;
  status: "completed" | "time_expired";
  endedAt: number;
  elapsedMs?: number;
  strictMode: boolean;
  caseSensitive: boolean;
  id?: string;
}

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function buildResult(
  state: SessionState,
  input: BuildResultInput,
): SessionResult {
  const startedAt = state.startedAt ?? input.endedAt;
  const durationMs = Math.max(
    1,
    input.elapsedMs ?? input.endedAt - startedAt,
  );
  const metrics = getLiveMetrics(state, durationMs, input.caseSensitive);

  return {
    id: input.id ?? createId(),
    sessionMode: input.sessionMode,
    challengeSlug: input.challengeSlug ?? null,
    challengeTitle: input.challengeTitle ?? null,
    stageId: input.stageId ?? null,
    status: input.status,
    startedAt,
    endedAt: input.endedAt,
    durationMs,
    targetCharacterCount: state.target.length,
    enteredCharacterCount: state.input.length,
    correctEntryEvents: state.correctEntries,
    incorrectEntryEvents: state.incorrectEntries,
    correctedMistakes: metrics.correctedMistakes,
    uncorrectedMistakes: metrics.uncorrectedMistakes,
    grossWpm: metrics.grossWpm,
    netWpm: metrics.netWpm,
    keystrokeAccuracy: metrics.keystrokeAccuracy,
    finalTextAccuracy: metrics.finalTextAccuracy,
    strictMode: input.strictMode,
    caseSensitive: input.caseSensitive,
  };
}
