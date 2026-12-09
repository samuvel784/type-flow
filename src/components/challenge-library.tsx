"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { CheckCircle2, Lock, Search, Shuffle } from "lucide-react";
import { CHALLENGES, STAGE_SUMMARIES } from "@/content/catalog";
import { getStageProgress } from "@/lib/progress/stats";
import { useProgress } from "@/lib/progress/useProgress";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 24;

export function ChallengeLibrary() {
  const { progress, loaded } = useProgress();
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const deferredQuery = useDeferredValue(query);
  const filterKey = `${deferredQuery}|${difficulty}|${stage}`;
  const [visibleFor, setVisibleFor] = useState(filterKey);
  if (visibleFor !== filterKey) {
    setVisibleFor(filterKey);
    setVisible(PAGE_SIZE);
  }

  const stages = useMemo(() => getStageProgress(progress), [progress]);
  const unlocked = useMemo(
    () =>
      new Map<number, boolean>(
        stages.map((entry) => [entry.stage.id, entry.unlocked]),
      ),
    [stages],
  );
  const completed = useMemo(() => {
    const set = new Set<string>();
    for (const session of progress.sessions) {
      if (session.stageId === null) continue;
      const entry = stages.find(
        (candidate) => candidate.stage.id === session.stageId,
      );
      if (
        session.status === "completed" &&
        session.challengeSlug &&
        session.finalTextAccuracy >=
          (entry?.stage.unlock.minFinalAccuracy ?? 95) &&
        session.keystrokeAccuracy >=
          (entry?.stage.unlock.minKeystrokeAccuracy ?? 90)
      ) {
        set.add(session.challengeSlug);
      }
    }
    return set;
  }, [progress.sessions, stages]);

  const filtered = useMemo(() => {
    const search = deferredQuery.trim().toLowerCase();
    return CHALLENGES.filter((challenge) => {
      if (stage !== "all" && String(challenge.stageId) !== stage) return false;
      if (difficulty !== "all" && challenge.difficulty !== difficulty) {
        return false;
      }
      if (!search) return true;
      return [
        challenge.title,
        challenge.text,
        challenge.id,
        challenge.skillTags.join(" "),
      ]
        .join(" ")
        .toLowerCase()
        .includes(search);
    });
  }, [deferredQuery, difficulty, stage]);

  const shown = filtered.slice(0, visible);
  const difficulties = ["beginner", "easy", "intermediate", "advanced", "expert"];

  return (
    <div className="shell space-y-8 py-10 sm:py-14">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Exercise library
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {CHALLENGES.length} original exercises
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Search the curriculum, read an objective, and start any unlocked
            exercise. Locked stages still appear so you can see what comes next.
            Free practice is always available independently.
          </p>
        </div>
        <Link
          href="/practice"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border bg-card px-5 font-semibold hover:bg-muted"
        >
          <Shuffle className="size-4" aria-hidden="true" />
          Free practice
        </Link>
      </header>

      <div className="space-y-4 rounded-2xl border bg-card p-4 shadow-sm">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor="library-search" className="sr-only">
            Search exercises
          </label>
          <input
            id="library-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, text, IDs, or skills…"
            className="h-11 w-full rounded-xl border bg-background pl-10 pr-3 text-sm"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex items-center gap-2 text-sm">
            <span className="shrink-0 text-muted-foreground">Stage</span>
            <select
              value={stage}
              onChange={(event) => setStage(event.target.value)}
              className="h-10 w-full rounded-lg border bg-background px-2"
            >
              <option value="all">All stages</option>
              {STAGE_SUMMARIES.map((summary) => (
                <option key={summary.id} value={summary.id}>
                  {String(summary.id).padStart(2, "0")} · {summary.title}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="shrink-0 text-muted-foreground">Difficulty</span>
            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              className="h-10 w-full rounded-lg border bg-background px-2"
            >
              <option value="all">All levels</option>
              {difficulties.map((level) => (
                <option key={level} value={level} className="capitalize">
                  {level}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p aria-live="polite">
          Showing {shown.length} of {filtered.length} matching exercises.
        </p>
        {(query || stage !== "all" || difficulty !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStage("all");
              setDifficulty("all");
            }}
            className="font-semibold text-primary underline underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-10 text-center">
          <Search className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
          <h2 className="mt-3 font-bold">No exercises match those filters</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a shorter search or clear the stage and difficulty filters.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((challenge) => {
            const stageUnlocked = unlocked.get(challenge.stageId) ?? false;
            return (
              <li key={challenge.id}>
                <Link
                  href={`/practice/${challenge.slug}`}
                  className="group flex h-full flex-col rounded-2xl border bg-card p-5 shadow-sm transition-colors hover:border-primary"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-muted-foreground">
                      {challenge.id}
                    </span>
                    <span className="flex items-center gap-1">
                      {completed.has(challenge.slug) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 font-semibold text-accent-foreground">
                          <CheckCircle2 className="size-3" aria-hidden="true" />
                          Passed
                        </span>
                      )}
                      {!stageUnlocked && loaded && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 font-semibold text-muted-foreground">
                          <Lock className="size-3" aria-hidden="true" />
                          Locked
                        </span>
                      )}
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 capitalize",
                          challenge.difficulty === "expert" &&
                            "border-destructive/40 text-destructive",
                        )}
                      >
                        {challenge.difficulty}
                      </span>
                    </span>
                  </div>
                  <h2 className="mt-3 font-bold group-hover:text-primary">
                    {challenge.title}
                  </h2>
                  <p className="mt-1 line-clamp-3 flex-1 text-sm text-muted-foreground">
                    {challenge.text}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>Stage {challenge.stageId}</span>
                    <span>{challenge.wordCount} words</span>
                    <span>{challenge.characterCount} chars</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {visible < filtered.length && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
            className="inline-flex h-11 items-center justify-center rounded-full border px-6 font-semibold hover:bg-muted"
          >
            Load more exercises
          </button>
        </div>
      )}
    </div>
  );
}
