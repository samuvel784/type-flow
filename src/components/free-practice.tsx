"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Shuffle } from "lucide-react";
import { CHALLENGES } from "@/content/catalog";
import type { Challenge } from "@/content/types";
import { TypingEngine } from "@/components/TypingEngine";
import { useProgress } from "@/lib/progress/useProgress";

function pickDifferent(currentSlug?: string): Challenge {
  if (CHALLENGES.length < 2) return CHALLENGES[0];
  const pool = currentSlug
    ? CHALLENGES.filter((challenge) => challenge.slug !== currentSlug)
    : CHALLENGES;
  return pool[Math.floor(Math.random() * pool.length)] ?? CHALLENGES[0];
}

export function FreePractice() {
  const { progress, loaded, addSession, updatePreferences } = useProgress();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    // A random exercise is chosen on the client so the markup matches the
    // server-rendered loading state on the first pass.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChallenge(pickDifferent());
  }, []);

  if (!loaded || !challenge) {
    return (
      <div className="shell max-w-4xl py-12">
        <div className="h-8 w-52 animate-pulse rounded bg-muted" />
        <div className="mt-4 h-4 w-full animate-pulse rounded bg-muted" />
        <div className="mt-8 h-72 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  return (
    <div className="shell max-w-4xl space-y-6 py-8 sm:py-12">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Free practice
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
            A timed session, without the path
          </h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            These exercises come from the same curated library, but free
            practice does not unlock curriculum stages. You can change the timer
            and settings before you begin.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setChallenge(pickDifferent(challenge.slug));
            setNotice("");
          }}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border bg-card px-5 font-semibold hover:bg-muted"
        >
          <Shuffle className="size-4" aria-hidden="true" />
          Shuffle exercise
        </button>
      </header>

      <div className="rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <h2 className="font-bold">{challenge.title}</h2>
            <p className="text-xs text-muted-foreground">
              {challenge.contentType} · {challenge.wordCount} words ·{" "}
              {challenge.skillTags.join(" · ")}
            </p>
          </div>
          <Link
            href="/custom"
            className="text-sm font-semibold text-primary underline underline-offset-4"
          >
            Use your own text
          </Link>
        </div>
        <TypingEngine
          key={challenge.slug}
          targetText={challenge.text}
          mode="free"
          challenge={{
            slug: challenge.slug,
            title: challenge.title,
            stageId: challenge.stageId,
          }}
          defaultDurationSeconds={60}
          preferences={progress.preferences}
          onPreferencesChange={updatePreferences}
          onResult={(result) => {
            const saved = addSession(result);
            setNotice(
              saved
                ? "Free-practice result saved in this browser."
                : "This result could not be saved in this browser.",
            );
          }}
          backHref="/learn"
          backLabel="Dashboard"
        />
      </div>

      <p className="min-h-5 text-sm text-muted-foreground" role="status">
        {notice}
      </p>
    </div>
  );
}
