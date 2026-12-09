import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, Code2, ShieldCheck } from "lucide-react";
import { CHALLENGES, TOTAL_WORDS } from "@/content/catalog";

export const metadata: Metadata = {
  title: "About",
  description:
    "What TypeFlow is, what it includes, and the limits of its practice metrics.",
};

export default function AboutPage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          About
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          A small, transparent typing trainer
        </h1>
        <p className="mt-3 text-muted-foreground">
          TypeFlow is a local-first practice app. It has a fixed curriculum,
          measured results, and no account system.
        </p>
      </header>

      <section className="mt-8 space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <BookOpenCheck className="size-5 text-primary" aria-hidden="true" />
          What is included
        </h2>
        <p>
          The curriculum contains {CHALLENGES.length} hand-authored exercises in
          15 stages, covering {TOTAL_WORDS.toLocaleString("en")} words. The
          stages move through the home row, the full alphabet, common phrases,
          capitalisation, punctuation, numbers, symbols, sentences, paragraphs,
          practical text, advanced mixed formats, and longer passages.
        </p>
        <p>
          Each exercise has a stated objective, a title, skill tags, a character
          count, and an estimated duration. The estimates assume a modest 30 WPM
          and are planning hints, not predictions.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
          What is not included
        </h2>
        <ul>
          <li>No accounts, profiles, public leaderboards, or social features.</li>
          <li>No certificates, rankings, or claims of professional competence.</li>
          <li>No advertising or analytics scripts in this version.</li>
          <li>No server-side storage of your typing results.</li>
          <li>No claim that a particular WPM is required for a job.</li>
        </ul>
        <p>
          Stage unlocking is a product feature based on published thresholds.
          It is not an externally validated qualification.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Code2 className="size-5 text-primary" aria-hidden="true" />
          How it is built
        </h2>
        <p>
          The app uses Next.js with React, TypeScript, Tailwind CSS, and Zod for
          storage validation. The typing engine segments text into Unicode
          grapheme clusters, uses a monotonic timer, and separates keystroke
          accuracy from final-text accuracy. Challenge uniqueness is checked at
          test time by normalised text and sentence comparison.
        </p>
        <p>
          Progress is stored under the localStorage key{" "}
          <code>typeflow.progress.v1</code>. The learning dashboard can export,
          import, reset, or delete it. See the{" "}
          <Link href="/privacy">privacy page</Link> for the complete data
          description.
        </p>
      </section>

      <section className="mt-8 rounded-xl border bg-card p-5">
        <h2 className="text-lg font-bold">Content and licence</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          The exercise passages were written for this project and marked
          &quot;Proprietary&quot; in the content metadata. Sentence and passage
          duplication is checked before release. If you find a factual error in
          a passage, report it to the operator of the copy you are using.
        </p>
      </section>
    </div>
  );
}
