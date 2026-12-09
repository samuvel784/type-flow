"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  BarChart3,
  BookOpenCheck,
  Check,
  Download,
  Flame,
  Lock,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
import { STAGE_SUMMARIES } from "@/content/catalog";
import {
  getDailyActivity,
  getProgressStatistics,
  getRecentSessions,
  getStageProgress,
} from "@/lib/progress/stats";
import {
  downloadProgress,
  importProgressJson,
  isStorageAvailable,
} from "@/lib/progress/storage";
import { useProgress } from "@/lib/progress/useProgress";
import { useTheme } from "@/components/theme-provider";
import type { ThemePreference } from "@/lib/progress/schema";
import { cn } from "@/lib/utils";

function formatDuration(ms: number): string {
  if (ms <= 0) return "—";
  const minutes = Math.floor(ms / 60_000);
  const seconds = Math.round((ms % 60_000) / 1000);
  if (minutes === 0) return `${seconds}s`;
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

function formatDate(timestamp: number): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(timestamp));
}

export function LearnDashboard() {
  const {
    progress,
    loaded,
    updatePreferences,
    deleteAll,
    resetJourney,
    replaceProgress,
  } = useProgress();
  const { theme, setTheme, resetTheme } = useTheme();
  const [message, setMessage] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const storageAvailable = useMemo(
    () => (typeof window === "undefined" ? true : isStorageAvailable()),
    [],
  );

  const stages = useMemo(() => getStageProgress(progress), [progress]);
  const stats = useMemo(() => getProgressStatistics(progress), [progress]);
  const activity = useMemo(() => getDailyActivity(progress, 14), [progress]);
  const recent = useMemo(() => getRecentSessions(progress, 8), [progress]);
  const current = stages.find((stage) => stage.unlocked && !stage.passed);
  const currentSummary = STAGE_SUMMARIES.find(
    (summary) => summary.id === current?.stage.id,
  );

  if (!loaded) {
    return (
      <div className="shell py-16">
        <div className="h-8 w-52 animate-pulse rounded bg-muted" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-24 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
        <div className="mt-8 h-64 animate-pulse rounded-2xl bg-muted" />
        <p className="mt-4 text-sm text-muted-foreground">
          Loading progress stored in this browser…
        </p>
      </div>
    );
  }

  const maxActivity = Math.max(1, ...activity.map((day) => day.sessions));

  return (
    <div className="shell space-y-10 py-10 sm:py-14">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Learning dashboard
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your typing path
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Stage progress uses completed curriculum sessions that meet the
            published thresholds. Free practice never unlocks a stage.
          </p>
        </div>
        <Link
          href={
            current
              ? `/practice/${currentSummary?.challenges[0]?.slug ?? ""}`
              : "/challenges"
          }
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          {current ? `Continue Stage ${String(current.stage.id).padStart(2, "0")}` : "Review exercises"}
        </Link>
      </header>

      {!storageAvailable && (
        <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          Browser storage is blocked or unavailable. You can still practise,
          but progress will not be saved after this tab closes.
        </div>
      )}

      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">
          Overall statistics
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {
              label: "Completed sessions",
              value: String(stats.completedSessions),
              icon: Check,
            },
            {
              label: "Best net WPM",
              value: stats.bestNetWpm > 0 ? String(Math.round(stats.bestNetWpm)) : "—",
              icon: BarChart3,
            },
            {
              label: "Average net WPM",
              value:
                stats.averageNetWpm > 0
                  ? String(Math.round(stats.averageNetWpm))
                  : "—",
              icon: BarChart3,
            },
            {
              label: "Average keystroke acc.",
              value:
                stats.completedSessions > 0
                  ? `${Math.round(stats.averageKeystrokeAccuracy)}%`
                  : "—",
              icon: Check,
            },
            {
              label: "Practice time",
              value: formatDuration(stats.totalPracticeMs),
              icon: BookOpenCheck,
            },
            {
              label: "Active days",
              value: String(stats.activeDays),
              icon: Flame,
            },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border bg-card p-4">
              <item.icon className="size-4 text-primary" aria-hidden="true" />
              <div className="mt-2 font-mono text-2xl font-bold">{item.value}</div>
              <div className="text-xs text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>
        {stats.completedSessions === 0 && (
          <p className="mt-3 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
            No completed sessions yet. These figures will appear after your first
            finished curriculum or free-practice attempt.
          </p>
        )}
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="stages-heading" className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="stages-heading" className="text-2xl font-bold">
                Curriculum stages
              </h2>
              <p className="text-sm text-muted-foreground">
                15 stages · 16 exercises each · unlock thresholds are shown in
                every card.
              </p>
            </div>
            {stats.currentStreak > 0 && (
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                {stats.currentStreak}-day streak
              </span>
            )}
          </div>

          <ol className="space-y-4">
            {STAGE_SUMMARIES.map((summary, index) => {
              const entry = stages[index];
              const complete = entry.passed;
              const locked = !entry.unlocked;
              return (
                <li
                  key={summary.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-card",
                    current?.stage.id === summary.id && "border-primary",
                    locked && "opacity-80",
                  )}
                >
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs font-bold">
                          {String(summary.id).padStart(2, "0")}
                        </span>
                        <h3 className="font-bold">{summary.title}</h3>
                        {complete && (
                          <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                            Passed
                          </span>
                        )}
                        {entry.mastered && (
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                            Mastery
                          </span>
                        )}
                        {locked && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                            <Lock className="size-3" aria-hidden="true" />
                            Locked
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {summary.subtitle}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Pass: {summary.unlock.minChallenges} distinct exercises
                        at {summary.unlock.minFinalAccuracy}% final-text and{" "}
                        {summary.unlock.minKeystrokeAccuracy}% keystroke accuracy.
                        Progress: {entry.completedCount}/
                        {summary.unlock.minChallenges}.
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
                      <div className="text-right">
                        <div className="font-mono text-lg font-bold">
                          {entry.completedCount > 0
                            ? `${Math.round(entry.averageFinalAccuracy)}%`
                            : "—"}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          avg final accuracy
                        </div>
                      </div>
                      {!locked ? (
                        <Link
                          href={`/practice/${summary.challenges[0]?.slug ?? ""}`}
                          className="rounded-full border px-4 py-1.5 text-center text-sm font-semibold hover:bg-muted"
                        >
                          {complete ? "Practise again" : "Open stage"}
                        </Link>
                      ) : (
                        <span className="rounded-full bg-muted px-4 py-1.5 text-center text-sm font-semibold text-muted-foreground">
                          Pass Stage {summary.id - 1}
                        </span>
                      )}
                    </div>
                  </div>

                  <details className="border-t">
                    <summary className="cursor-pointer px-5 py-3 text-sm font-medium text-muted-foreground hover:bg-muted/40">
                      {summary.challenges.length} exercises ·{" "}
                      {summary.totalWords} words
                    </summary>
                    <ul className="grid gap-1 px-5 pb-5 sm:grid-cols-2">
                      {summary.challenges.map((challenge) => (
                        <li key={challenge.id}>
                          {locked ? (
                            <span className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground">
                              <span className="truncate">{challenge.title}</span>
                              <Lock className="size-3" aria-hidden="true" />
                            </span>
                          ) : (
                            <Link
                              href={`/practice/${challenge.slug}`}
                              className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-muted"
                            >
                              <span className="truncate">{challenge.title}</span>
                              <span className="font-mono text-xs text-muted-foreground">
                                {challenge.characterCount}
                              </span>
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="space-y-6">
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="font-bold">Last 14 days</h2>
            {stats.totalSessions === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                No activity yet. The chart uses session durations actually
                recorded in this browser.
              </p>
            ) : (
              <>
                <div className="mt-4 flex h-28 items-end gap-1" aria-hidden="true">
                  {activity.map((day) => (
                    <div
                      key={day.date}
                      className="flex h-full flex-1 items-end rounded-sm bg-muted"
                      title={`${day.date}: ${day.sessions} sessions, ${day.minutes} minutes`}
                    >
                      <div
                        className="w-full rounded-sm bg-primary"
                        style={{
                          height: `${Math.max(
                            day.sessions > 0 ? 8 : 0,
                            (day.sessions / maxActivity) * 100,
                          )}%`,
                        }}
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Daily session counts. Hover a bar for the exact date and
                  session duration.
                </p>
              </>
            )}
          </section>

          <section className="rounded-2xl border bg-card p-5">
            <h2 className="font-bold">Recent sessions</h2>
            {recent.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">
                No sessions stored. Complete a curriculum exercise or free
                practice to create one.
              </p>
            ) : (
              <ul className="mt-3 divide-y">
                {recent.map((session) => (
                  <li key={session.id} className="py-3 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium">
                          {session.challengeTitle ?? "Free practice"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(session.endedAt)} ·{" "}
                          {session.sessionMode === "curriculum"
                            ? `Stage ${session.stageId}`
                            : session.sessionMode}
                        </p>
                      </div>
                      <div className="text-right font-mono">
                        <div>{Math.round(session.netWpm)} WPM</div>
                        <div className="text-xs text-muted-foreground">
                          {Math.round(session.finalTextAccuracy)}%
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-2xl border bg-card p-5">
            <h2 className="font-bold">Preferences</h2>
            <div className="mt-3 space-y-3 text-sm">
              <label className="flex items-center justify-between gap-3">
                <span>Theme</span>
                <select
                  value={theme}
                  onChange={(event) =>
                    setTheme(event.target.value as ThemePreference)
                  }
                  className="rounded-md border bg-background px-2 py-1"
                >
                  <option value="system">System</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </label>
              <label className="flex items-center justify-between gap-3">
                <span>Strict mode</span>
                <input
                  type="checkbox"
                  className="size-4 accent-[var(--primary)]"
                  checked={progress.preferences.strictMode}
                  onChange={(event) =>
                    updatePreferences({ strictMode: event.target.checked })
                  }
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span>Case sensitive</span>
                <input
                  type="checkbox"
                  className="size-4 accent-[var(--primary)]"
                  checked={progress.preferences.caseSensitive}
                  onChange={(event) =>
                    updatePreferences({ caseSensitive: event.target.checked })
                  }
                />
              </label>
              <label className="flex items-center justify-between gap-3">
                <span>Key sound</span>
                <input
                  type="checkbox"
                  className="size-4 accent-[var(--primary)]"
                  checked={progress.preferences.soundEnabled}
                  onChange={(event) =>
                    updatePreferences({ soundEnabled: event.target.checked })
                  }
                />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-5">
            <h2 className="font-bold">Your data</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Stored under <code className="text-xs">typeflow.progress.v1</code>{" "}
              in this browser only. Export before clearing browser data if you
              want a backup.
            </p>
            <div className="mt-4 grid gap-2">
              <button
                type="button"
                onClick={() => downloadProgress(progress)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-muted"
              >
                <Download className="size-4" aria-hidden="true" />
                Export progress
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-muted"
              >
                <Upload className="size-4" aria-hidden="true" />
                Import progress
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                aria-label="Choose a TypeFlow progress export"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  const text = await file.text();
                  const imported = importProgressJson(text);
                  if (!imported.ok) {
                    setMessage(imported.error);
                  } else {
                    const saved = replaceProgress(imported.progress);
                    setMessage(
                      saved
                        ? "Progress imported successfully."
                        : "Progress could not be saved in this browser.",
                    );
                  }
                  event.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      "Delete all stored sessions and preferences in this browser? This cannot be undone.",
                    )
                  ) {
                    deleteAll();
                    resetTheme();
                    setMessage("All local data was deleted.");
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-destructive/40 px-3 py-2 text-sm font-semibold text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="size-4" aria-hidden="true" />
                Delete all local data
              </button>
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      "Reset the journey and keep your preferences? This removes all stored sessions.",
                    )
                  ) {
                    resetJourney();
                    setMessage("Journey reset. Preferences were kept.");
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-muted"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Reset journey only
              </button>
            </div>
            <p className="mt-3 min-h-5 text-sm" role="status">
              {message}
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
