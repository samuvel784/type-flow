"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Gauge,
  RotateCcw,
  Timer as TimerIcon,
  Volume2,
  VolumeX,
} from "lucide-react";
import { playKeyTone } from "@/lib/audio";
import {
  applyInput,
  buildResult,
  createSessionState,
  getLiveMetrics,
  type SessionMode,
  type SessionResult,
  type SessionState,
} from "@/lib/typing/session";
import { compareGraphemes } from "@/lib/typing/metrics";
import { useSessionTimer } from "@/lib/typing/useSessionTimer";
import type { Preferences } from "@/lib/progress/schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface TypingEngineProps {
  targetText: string;
  mode: SessionMode;
  challenge?: { slug: string; title: string; stageId: number } | null;
  defaultDurationSeconds?: number | null;
  preferences: Preferences;
  onPreferencesChange?: (preferences: Partial<Preferences>) => void;
  onResult?: (result: SessionResult) => void;
  nextHref?: string;
  backHref: string;
  backLabel: string;
}

const durationOptions: Array<{ value: string; label: string }> = [
  { value: "none", label: "Stopwatch" },
  { value: "30", label: "30 seconds" },
  { value: "60", label: "1 minute" },
  { value: "120", label: "2 minutes" },
  { value: "300", label: "5 minutes" },
];

function formatClock(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatPercent(value: number): string {
  return `${Math.round(value * 10) / 10}%`;
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border bg-card px-3 py-2.5">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 font-mono text-xl font-bold tabular-nums text-foreground">
        {value}
      </div>
      {hint && <div className="text-[11px] text-muted-foreground">{hint}</div>}
    </div>
  );
}

export function TypingEngine({
  targetText,
  mode,
  challenge = null,
  defaultDurationSeconds = null,
  preferences,
  onPreferencesChange,
  onResult,
  nextHref,
  backHref,
  backLabel,
}: TypingEngineProps) {
  const [state, setState] = useState<SessionState>(() =>
    createSessionState(targetText),
  );
  const stateRef = useRef(state);
  const [duration, setDuration] = useState<number | null>(
    defaultDurationSeconds,
  );
  const [draft, setDraft] = useState("");
  const [composing, setComposing] = useState(false);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const composingRef = useRef(false);
  const finishedRef = useRef(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const activeRef = useRef<HTMLSpanElement>(null);
  const finishRef = useRef<(status: "time_expired") => void>(() => undefined);

  const options = useMemo(
    () => ({
      caseSensitive: preferences.caseSensitive,
      strictMode: preferences.strictMode,
    }),
    [preferences.caseSensitive, preferences.strictMode],
  );

  const timer = useSessionTimer({
    limitSeconds: duration,
    onExpire: () => finishRef.current("time_expired"),
  });

  const commit = useCallback((next: SessionState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  const finish = useCallback(
    (status: "completed" | "time_expired", override?: SessionState) => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      const current = override ?? stateRef.current;
      const endedAt = Date.now();
      const rawElapsed = timer.getElapsedMs();
      const cappedElapsed =
        duration !== null
          ? Math.min(rawElapsed, duration * 1000)
          : rawElapsed;
      const elapsedMs = Math.max(1, cappedElapsed);

      const nextState: SessionState =
        current.status === status ? current : { ...current, status };
      commit(nextState);
      timer.stop();

      const nextResult = buildResult(nextState, {
        sessionMode: mode,
        challengeSlug: challenge?.slug ?? null,
        challengeTitle: challenge?.title ?? null,
        stageId: challenge?.stageId ?? null,
        status,
        endedAt,
        elapsedMs,
        strictMode: preferences.strictMode,
        caseSensitive: preferences.caseSensitive,
      });

      setResult(nextResult);
      setResultsOpen(true);
      setAnnouncement(
        status === "completed"
          ? "Session complete. Results are ready."
          : "Time is up. Your partial results are ready.",
      );
      onResult?.(nextResult);
    },
    [challenge, commit, duration, mode, onResult, preferences, timer],
  );

  useEffect(() => {
    finishRef.current = (status) => finish(status);
  }, [finish]);

  const resetAttempt = useCallback(
    (focus = true) => {
      finishedRef.current = false;
      composingRef.current = false;
      setComposing(false);
      const next = createSessionState(targetText);
      stateRef.current = next;
      setState(next);
      setDraft("");
      setResult(null);
      setResultsOpen(false);
      setAnnouncement("");
      timer.reset();
      if (focus) {
        window.setTimeout(() => inputRef.current?.focus(), 0);
      }
    },
    [targetText, timer],
  );

  useEffect(() => {
    // The engine is normally keyed by exercise, but resetting here keeps a
    // long-lived instance correct if a parent swaps the target text in place.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    resetAttempt(false);
    setDuration(defaultDurationSeconds);
    // Only reset when the exercise itself changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetText, defaultDurationSeconds]);

  useEffect(() => {
    activeRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [state.input.length]);

  const processValue = useCallback(
    (value: string) => {
      if (finishedRef.current) return;
      const previous = stateRef.current;
      const applied = applyInput(previous, value, options);
      if (applied.blocked) return;

      const next = applied.state;
      commit(next);

      const firstEntry =
        previous.startedAt === null && next.startedAt !== null;
      if (firstEntry) timer.start();

      if (next.input.length > previous.input.length) {
        playKeyTone(preferences.soundEnabled);
      }

      if (next.status === "completed") {
        finish("completed", next);
      }
    },
    [commit, finish, options, preferences.soundEnabled, timer],
  );

  const onChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = event.target.value;
    if (
      composingRef.current ||
      (event.nativeEvent as InputEvent).isComposing
    ) {
      setDraft(value);
      return;
    }
    processValue(value);
  };

  const onCompositionStart = () => {
    composingRef.current = true;
    setComposing(true);
    setDraft(stateRef.current.input.join(""));
  };

  const onCompositionEnd = (
    event: React.CompositionEvent<HTMLTextAreaElement>,
  ) => {
    composingRef.current = false;
    setComposing(false);
    const value = event.currentTarget.value;
    setDraft("");
    processValue(value);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Escape") {
      inputRef.current?.blur();
      return;
    }
    if (
      preferences.strictMode &&
      (event.key === "Backspace" || event.key === "Delete")
    ) {
      event.preventDefault();
      setAnnouncement("Backspace is disabled while strict mode is on.");
    }
  };

  const metrics = getLiveMetrics(
    state,
    Math.max(1, timer.elapsedMs),
    preferences.caseSensitive,
  );
  const target = state.target;
  const typed = state.input;
  const progress = metrics.progressPercent;
  const isStarted = state.startedAt !== null;
  const isFinished = result !== null;
  const timeDisplay =
    duration !== null ? (timer.remainingMs ?? duration * 1000) : timer.elapsedMs;
  const timeLabel = duration !== null ? "Time left" : "Elapsed";

  const canChangeSettings = !isStarted && !isFinished;

  const updatePreference = (partial: Partial<Preferences>) => {
    onPreferencesChange?.(partial);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label={timeLabel} value={formatClock(timeDisplay)} />
        <Stat label="Net WPM" value={String(Math.round(metrics.netWpm))} />
        <Stat
          label="Keystroke accuracy"
          value={formatPercent(metrics.keystrokeAccuracy)}
        />
        <Stat
          label="Final text accuracy"
          value={formatPercent(metrics.finalTextAccuracy)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
        <span>
          Gross WPM <strong className="font-mono text-foreground">{Math.round(metrics.grossWpm)}</strong>
        </span>
        <span>
          Mistakes <strong className="font-mono text-foreground">{metrics.mistakes}</strong>
        </span>
        <span>
          Corrected <strong className="font-mono text-foreground">{metrics.correctedMistakes}</strong>
        </span>
        <span>
          Uncorrected <strong className="font-mono text-foreground">{metrics.uncorrectedMistakes}</strong>
        </span>
        <span>
          Progress <strong className="font-mono text-foreground">{Math.round(progress)}%</strong>
        </span>
      </div>

      <div
        className={cn(
          "relative rounded-2xl border-2 bg-card shadow-sm transition-colors focus-within:border-primary",
          preferences.strictMode ? "border-primary/30" : "border-border",
        )}
      >
        <textarea
          ref={inputRef}
          value={composing ? draft : typed.join("")}
          onChange={onChange}
          onCompositionStart={onCompositionStart}
          onCompositionEnd={onCompositionEnd}
          onKeyDown={onKeyDown}
          onPaste={(event) => {
            event.preventDefault();
            setAnnouncement("Pasting is disabled during a session.");
          }}
          onCut={(event) => event.preventDefault()}
          onDrop={(event) => event.preventDefault()}
          readOnly={isFinished}
          aria-label="Typing input. The text to copy is shown above this field."
          aria-describedby="typing-help"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className="absolute inset-0 z-10 h-full w-full cursor-text resize-none opacity-0"
        />

        <p id="typing-help" className="sr-only">
          Start typing to begin the timer. Backspace works unless strict mode is
          enabled. Paste and drop are disabled.
        </p>

        <div className="min-h-40 p-4 sm:min-h-48 sm:p-6">
          <p className="sr-only">Target text: {targetText}</p>
          <div
            aria-hidden="true"
            className="typing-surface whitespace-pre-wrap break-words font-mono text-lg tracking-wide sm:text-xl"
          >
            {target.map((grapheme, index) => {
              const actual = typed[index];
              const isActive = index === typed.length && !isFinished;
              const isCorrect =
                actual !== undefined &&
                compareGraphemes(
                  actual,
                  grapheme,
                  preferences.caseSensitive,
                );
              const isIncorrect =
                actual !== undefined &&
                !compareGraphemes(
                  actual,
                  grapheme,
                  preferences.caseSensitive,
                );

              return (
                <span
                  key={`${grapheme}-${index}`}
                  ref={isActive ? activeRef : undefined}
                  className={cn(
                    "relative rounded-sm",
                    isCorrect && "text-success",
                    isIncorrect && "bg-destructive/15 text-destructive underline decoration-destructive decoration-2 underline-offset-4",
                    actual === undefined && !isActive && "text-muted-foreground/55",
                    isActive && "typing-caret",
                  )}
                >
                  {grapheme === "\n" ? (
                    <>
                      <br />
                      <span className="sr-only">new line</span>
                    </>
                  ) : grapheme === " " ? (
                    "\u00a0"
                  ) : (
                    grapheme
                  )}
                </span>
              );
            })}
          </div>
        </div>

        {!isStarted && !isFinished && (
          <div className="border-t bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
            Click here or start typing. The timer begins with your first
            character.
          </div>
        )}
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-150"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      <div className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              className="size-4 accent-[var(--primary)]"
              checked={preferences.strictMode}
              disabled={!canChangeSettings}
              onChange={(event) =>
                updatePreference({ strictMode: event.target.checked })
              }
            />
            Strict mode
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              className="size-4 accent-[var(--primary)]"
              checked={preferences.caseSensitive}
              disabled={!canChangeSettings}
              onChange={(event) =>
                updatePreference({ caseSensitive: event.target.checked })
              }
            />
            Case sensitive
          </label>
          <button
            type="button"
            onClick={() =>
              updatePreference({ soundEnabled: !preferences.soundEnabled })
            }
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted"
            aria-pressed={preferences.soundEnabled}
          >
            {preferences.soundEnabled ? (
              <Volume2 className="size-4" aria-hidden="true" />
            ) : (
              <VolumeX className="size-4" aria-hidden="true" />
            )}
            Sound {preferences.soundEnabled ? "on" : "off"}
          </button>
          <label className="flex items-center gap-2 text-sm font-medium">
            <span className="text-muted-foreground">Timer</span>
            <select
              value={duration === null ? "none" : String(duration)}
              disabled={!canChangeSettings}
              onChange={(event) => {
                const next =
                  event.target.value === "none"
                    ? null
                    : Number(event.target.value);
                setDuration(next);
                timer.reset();
              }}
              className="rounded-md border bg-background px-2 py-1 text-sm disabled:opacity-60"
            >
              {duration !== null &&
                !durationOptions.some(
                  (option) => option.value === String(duration),
                ) && (
                  <option value={String(duration)}>{duration} seconds</option>
                )}
              {durationOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => resetAttempt()}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-muted"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Restart
          </button>
          {isFinished && result && (
            <button
              type="button"
              onClick={() => setResultsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
            >
              <Gauge className="size-4" aria-hidden="true" />
              View results
            </button>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {preferences.strictMode
          ? "Strict mode is on: backspace and delete are blocked."
          : "Backspace is allowed. Keystroke accuracy still counts every mistaken entry."}
      </p>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      <Dialog open={resultsOpen && result !== null} onOpenChange={setResultsOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <CheckCircle2 className="size-5 text-primary" aria-hidden="true" />
              {result?.status === "completed" ? "Session complete" : "Time expired"}
            </DialogTitle>
            <DialogDescription>
              {result?.status === "completed"
                ? "These are the measured results from this attempt."
                : "The timer reached zero. These results describe the text completed so far."}
            </DialogDescription>
          </DialogHeader>

          {result && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <Stat label="Net WPM" value={String(Math.round(result.netWpm))} />
                <Stat label="Gross WPM" value={String(Math.round(result.grossWpm))} />
                <Stat
                  label="Time"
                  value={formatClock(result.durationMs)}
                />
                <Stat
                  label="Keystroke acc."
                  value={formatPercent(result.keystrokeAccuracy)}
                />
                <Stat
                  label="Final text acc."
                  value={formatPercent(result.finalTextAccuracy)}
                />
                <Stat
                  label="Mistakes"
                  value={String(result.incorrectEntryEvents)}
                  hint={`${result.uncorrectedMistakes} uncorrected`}
                />
              </div>
              <dl className="grid gap-1 rounded-xl bg-muted/50 p-4 text-sm sm:grid-cols-2">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Characters typed</dt>
                  <dd className="font-mono">{result.enteredCharacterCount}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Target length</dt>
                  <dd className="font-mono">{result.targetCharacterCount}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Corrected mistakes</dt>
                  <dd className="font-mono">{result.correctedMistakes}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Uncorrected mistakes</dt>
                  <dd className="font-mono">{result.uncorrectedMistakes}</dd>
                </div>
              </dl>
              <p className="text-xs text-muted-foreground">
                Net WPM uses correct keystrokes. Keystroke accuracy counts every
                entry event; final text accuracy compares the finished text with
                the target.
              </p>
            </div>
          )}

          <DialogFooter className="gap-2 sm:justify-between">
            <button
              type="button"
              onClick={() => {
                setResultsOpen(false);
                window.setTimeout(() => resetAttempt(), 0);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Try again
            </button>
            <div className="flex flex-wrap gap-2">
              {nextHref ? (
                <Link
                  href={nextHref}
                  className="inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold hover:bg-muted"
                >
                  Next exercise
                </Link>
              ) : null}
              <Link
                href={backHref}
                className="inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold hover:bg-muted"
              >
                {backLabel}
              </Link>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex items-center justify-between gap-3 text-sm">
        <Link href={backHref} className="text-muted-foreground hover:text-foreground">
          ← {backLabel}
        </Link>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <TimerIcon className="size-4" aria-hidden="true" />
          Monotonic timer
        </span>
      </div>
    </div>
  );
}
