"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Keyboard } from "lucide-react";
import { TypingEngine } from "@/components/TypingEngine";
import { useProgress } from "@/lib/progress/useProgress";

const MIN_CHARACTERS = 10;
const MAX_CHARACTERS = 5000;

export function CustomPractice() {
  const { progress, loaded, addSession, updatePreferences } = useProgress();
  const [text, setText] = useState("");
  const [duration, setDuration] = useState(60);
  const [active, setActive] = useState(false);
  const [notice, setNotice] = useState("");

  const trimmed = text.trim();
  const characterCount = Array.from(trimmed).length;
  const valid =
    characterCount >= MIN_CHARACTERS &&
    characterCount <= MAX_CHARACTERS &&
    Number.isInteger(duration) &&
    duration >= 10 &&
    duration <= 600;

  if (active) {
    return (
      <div className="shell max-w-4xl space-y-6 py-8 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActive(false)}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold hover:bg-muted"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Edit custom text
          </button>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
            Custom session · {duration}s timer
          </span>
        </div>

        <div className="rounded-2xl border bg-card p-3 shadow-sm sm:p-5">
          <TypingEngine
            targetText={trimmed}
            mode="custom"
            defaultDurationSeconds={duration}
            preferences={progress.preferences}
            onPreferencesChange={updatePreferences}
            onResult={(result) => {
              const saved = addSession(result);
              setNotice(
                saved
                  ? "Custom session result saved in this browser."
                  : "This result could not be saved in this browser.",
              );
            }}
            backHref="/custom"
            backLabel="Custom setup"
          />
        </div>

        <p className="min-h-5 text-sm text-muted-foreground" role="status">
          {notice}
        </p>
      </div>
    );
  }

  return (
    <div className="shell max-w-3xl space-y-8 py-10 sm:py-14">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Custom practice
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight">
          Use your own text
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Paste a passage, set a countdown, and type. Custom sessions do not
          unlock curriculum stages. The text you enter is not uploaded or saved
          as content; only the resulting session metrics are stored locally.
        </p>
      </header>

      <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <label htmlFor="custom-text" className="text-sm font-semibold">
          Text to type
        </label>
        <textarea
          id="custom-text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={8}
          placeholder="Paste or type a passage here…"
          className="mt-2 w-full resize-y rounded-xl border bg-background p-3 font-mono text-sm leading-relaxed"
          aria-describedby="custom-text-count"
        />
        <div
          id="custom-text-count"
          className="mt-1 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground"
        >
          <span>
            {characterCount} / {MAX_CHARACTERS} characters · minimum{" "}
            {MIN_CHARACTERS}
          </span>
          {characterCount > MAX_CHARACTERS && (
            <span className="text-destructive">Too long to start</span>
          )}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <label htmlFor="custom-duration" className="text-sm font-semibold">
              Countdown
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {[30, 60, 120, 300].map((seconds) => (
                <button
                  key={seconds}
                  type="button"
                  onClick={() => setDuration(seconds)}
                  aria-pressed={duration === seconds}
                  className={
                    duration === seconds
                      ? "rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                      : "rounded-full border px-4 py-2 text-sm font-semibold hover:bg-muted"
                  }
                >
                  {seconds}s
                </button>
              ))}
              <input
                id="custom-duration"
                type="number"
                min={10}
                max={600}
                value={duration}
                onChange={(event) => setDuration(Number(event.target.value))}
                className="h-10 w-24 rounded-lg border bg-background px-3 font-mono text-sm"
                aria-label="Custom countdown in seconds"
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Between 10 and 600 seconds.
            </p>
          </div>

          <button
            type="button"
            disabled={!valid}
            onClick={() => {
              setNotice("");
              setActive(true);
            }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Keyboard className="size-4" aria-hidden="true" />
            Start custom session
          </button>
        </div>

        {!loaded && (
          <p className="mt-4 text-xs text-muted-foreground" role="status">
            Loading your saved preferences…
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <h2 className="font-semibold">What is measured</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The same engine is used here: gross and net WPM, keystroke accuracy,
            final-text accuracy, and mistake events.
          </p>
        </div>
        <div className="rounded-xl border bg-card p-5">
          <h2 className="font-semibold">What is not measured</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Custom sessions do not count toward stage completion or mastery.
            They are separate from the curriculum.
          </p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Prefer a curated exercise?{" "}
        <Link href="/practice" className="font-semibold text-primary underline underline-offset-4">
          Try free practice
        </Link>
        .
      </p>
    </div>
  );
}
