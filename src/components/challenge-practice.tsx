"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { TypingEngine } from "@/components/TypingEngine";
import { useProgress } from "@/lib/progress/useProgress";
import { getStageProgress } from "@/lib/progress/stats";
import type { Challenge } from "@/content/types";
import type { SessionResult } from "@/lib/typing/session";

interface ChallengePracticeProps {
  challenge: Challenge;
  next: Challenge | null;
}

export function ChallengePractice({ challenge, next }: ChallengePracticeProps) {
  const { progress, loaded, addSession, updatePreferences } = useProgress();
  const [notice, setNotice] = useState("");
  const stages = useMemo(() => getStageProgress(progress), [progress]);
  const current = stages.find((entry) => entry.stage.id === challenge.stageId);
  const nextStage = next
    ? stages.find((entry) => entry.stage.id === next.stageId)
    : undefined;
  const nextUnlocked = !next || next.stageId === challenge.stageId || nextStage?.unlocked;

  const completedBefore = useMemo(() => {
    if (!current) return false;
    return progress.sessions.some(
      (session) =>
        session.sessionMode === "curriculum" &&
        session.challengeSlug === challenge.slug &&
        session.status === "completed" &&
        session.finalTextAccuracy >= current.stage.unlock.minFinalAccuracy &&
        session.keystrokeAccuracy >= current.stage.unlock.minKeystrokeAccuracy,
    );
  }, [challenge.slug, current, progress.sessions]);

  if (!loaded) {
    return (
      <div className="shell max-w-4xl py-12">
        <div className="h-8 w-52 animate-pulse rounded bg-muted" />
        <div className="mt-4 h-4 w-full animate-pulse rounded bg-muted" />
        <div className="mt-8 h-72 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  if (!current?.unlocked) {
    return (
      <div className="shell max-w-2xl py-16">
        <div className="rounded-3xl border bg-card p-8 text-center shadow-sm">
          <Lock className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
          <h1 className="mt-4 text-2xl font-bold">This stage is locked</h1>
          <p className="mt-2 text-muted-foreground">
            Stage {challenge.stageId} becomes available after you pass the
            previous stage. This check uses progress stored in this browser.
          </p>
          <Link
            href="/learn"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 font-semibold text-primary-foreground"
          >
            View the curriculum
          </Link>
        </div>
      </div>
    );
  }

  const onResult = (result: SessionResult) => {
    addSession(result);
    setNotice(
      result.status === "completed"
        ? "Result saved in this browser."
        : "Partial result saved. Timed-out sessions do not count toward stage unlocking.",
    );
  };

  return (
    <div className="shell max-w-4xl space-y-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold hover:bg-muted"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Dashboard
        </Link>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-muted px-2.5 py-1 font-semibold">
            Stage {String(challenge.stageId).padStart(2, "0")}
          </span>
          <span className="rounded-full border px-2.5 py-1 capitalize">
            {challenge.difficulty}
          </span>
          <span className="rounded-full border px-2.5 py-1">
            {challenge.contentType}
          </span>
          {completedBefore && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 font-semibold text-accent-foreground">
              <CheckCircle2 className="size-3" aria-hidden="true" />
              Passed before
            </span>
          )}
        </div>
      </div>

      <header className="space-y-2">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          {challenge.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {challenge.objective}
        </p>
        <p className="text-xs text-muted-foreground">
          {challenge.wordCount} words · {challenge.characterCount} characters ·{" "}
          {challenge.skillTags.join(" · ")}
        </p>
      </header>

      <div className="rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
        <TypingEngine
          targetText={challenge.text}
          mode="curriculum"
          challenge={{
            slug: challenge.slug,
            title: challenge.title,
            stageId: challenge.stageId,
          }}
          preferences={progress.preferences}
          onPreferencesChange={updatePreferences}
          onResult={onResult}
          nextHref={
            next && nextUnlocked ? `/practice/${next.slug}` : undefined
          }
          backHref="/learn"
          backLabel="Dashboard"
        />
      </div>

      <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="min-h-5" role="status">
          {notice}
        </p>
        <p className="inline-flex items-center gap-1.5">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Results stay in this browser.
        </p>
      </div>
    </div>
  );
}
