import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Keyboard,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CHALLENGES, STAGE_SUMMARIES, TOTAL_WORDS } from "@/content/catalog";

const features = [
  {
    icon: BookOpenCheck,
    title: "A set curriculum",
    body: "Fifteen stages move from the home row to paragraphs and mixed formats. Each stage has sixteen exercises.",
  },
  {
    icon: BarChart3,
    title: "Metrics you can inspect",
    body: "See gross WPM, net WPM, keystroke accuracy, final-text accuracy, and corrected versus uncorrected mistakes.",
  },
  {
    icon: LockKeyhole,
    title: "Threshold-based unlocking",
    body: "The next stage opens only when you complete enough distinct exercises at the stated accuracy thresholds.",
  },
  {
    icon: ShieldCheck,
    title: "Local-first progress",
    body: "Results and preferences stay in this browser. Export, import, or delete them at any time from the dashboard.",
  },
] as const;

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,var(--accent),transparent_45%)] opacity-70"
        />
        <div className="shell relative grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Structured practice, honest numbers
            </p>
            <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Learn to type with a path you can follow.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              TypeFlow is a browser-based typing trainer with {CHALLENGES.length}{" "}
              original exercises across {STAGE_SUMMARIES.length} stages. Practise
              deliberately, see exactly how your results were calculated, and
              unlock the next stage when you meet its published thresholds.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/learn"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
              >
                Open the curriculum
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/practice"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border bg-card px-6 text-base font-semibold transition-colors hover:bg-muted"
              >
                Try free practice
              </Link>
            </div>
            <dl className="grid max-w-xl grid-cols-3 gap-3 pt-2">
              {[
                { value: String(CHALLENGES.length), label: "exercises" },
                { value: String(STAGE_SUMMARIES.length), label: "stages" },
                {
                  value: TOTAL_WORDS.toLocaleString("en"),
                  label: "words to type",
                },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border bg-card/80 p-3">
                  <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md rounded-3xl border bg-card p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-semibold uppercase tracking-wide">
                Stage 01 · Exercise 01
              </span>
              <span>F and J anchors</span>
            </div>
            <p className="typing-surface min-h-32 rounded-xl border bg-background p-4 font-mono text-xl">
              Rest the left index finger on F and the right index on J, then
              alternate.{" "}
              <span className="typing-caret text-primary">fff jjj</span>
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                ["Net WPM", "—"],
                ["Accuracy", "—"],
                ["Mistakes", "—"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-muted/60 p-2">
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {label}
                  </div>
                  <div className="font-mono text-lg font-bold">{value}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Empty until you type. No sample statistics are shown.
            </p>
            <div className="pointer-events-none absolute -bottom-4 -right-3 rounded-full border bg-background p-3 shadow-md">
              <Keyboard className="size-6 text-primary" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-16">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            What is actually included
          </h2>
          <p className="mt-2 text-muted-foreground">
            Every feature below is implemented in this version. Nothing here
            relies on accounts, advertising, or a remote profile.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border bg-card p-6 shadow-sm"
            >
              <feature.icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y bg-card/60">
        <div className="shell grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              How a session works
            </h2>
            <ol className="mt-6 space-y-5">
              {[
                {
                  title: "Choose an exercise",
                  body: "Start at Stage 01 or pick free practice if you only want a timed session.",
                },
                {
                  title: "Type the displayed text",
                  body: "The timer begins with the first character. Mistakes are marked per position as you go.",
                },
                {
                  title: "Review the measured result",
                  body: "Completion and timeout are distinct statuses. Uncorrected mistakes remain visible in the result.",
                },
                {
                  title: "Unlock the next stage",
                  body: "Complete five distinct exercises in a stage at 95% final-text accuracy and 90% keystroke accuracy.",
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border bg-background p-6 sm:p-8">
            <h2 className="text-xl font-bold">Free practice stays separate</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Free practice and custom text do not unlock curriculum stages.
              Their sessions can still appear in your overall activity and
              accuracy totals, because those numbers are real measurements.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Link
                href="/practice"
                className="rounded-xl border p-4 transition-colors hover:bg-muted"
              >
                <span className="font-semibold">Free practice</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  Random curriculum exercises with a timer.
                </span>
              </Link>
              <Link
                href="/custom"
                className="rounded-xl border p-4 transition-colors hover:bg-muted"
              >
                <span className="font-semibold">Custom text</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  Paste your own text. Session-only practice.
                </span>
              </Link>
            </div>
            <p className="mt-6 rounded-xl bg-muted/50 p-4 text-sm text-muted-foreground">
              There are no accounts, public leaderboards, certifications, or
              testimonials. Your progress is not uploaded.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-16">
        <div className="rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Begin at the home row.
              </h2>
              <p className="mt-2 max-w-xl text-primary-foreground/85">
                The first stage is available immediately. Your browser keeps
                whatever you complete.
              </p>
            </div>
            <Link
              href="/learn"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-background px-6 font-semibold text-foreground"
            >
              Go to dashboard
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
