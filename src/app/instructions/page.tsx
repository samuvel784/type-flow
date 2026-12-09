import type { Metadata } from "next";
import Link from "next/link";
import { Keyboard, Monitor, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Typing guide",
  description:
    "A practical guide to home-row placement, posture, and deliberate typing practice.",
};

const rows = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L", ";"],
  ["Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"],
];

export default function InstructionsPage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Guide
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Typing with less guesswork
        </h1>
        <p className="mt-3 text-muted-foreground">
          There is no single technique that guarantees a speed. The advice below
          is about reducing unnecessary movement and making practice easier to
          repeat.
        </p>
      </header>

      <section className="mt-8 space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Keyboard className="size-5 text-primary" aria-hidden="true" />
          Start with the home row
        </h2>
        <p>
          On a US QWERTY keyboard, place the left index finger on F and the right
          index on J. The small bumps on those keys can help you find the
          position without looking. The remaining fingers rest on A S D and K L
          ;, with the thumbs near the space bar.
        </p>
        <div className="overflow-x-auto rounded-2xl border bg-card p-4">
          <div className="mx-auto w-max space-y-2">
            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex gap-2">
                {row.map((key) => (
                  <kbd
                    key={key}
                    className={
                      ["F", "J"].includes(key)
                        ? "flex size-10 items-center justify-center rounded-lg border-2 border-primary bg-primary/10 font-mono font-bold text-primary"
                        : ["A", "S", "D", "K", "L", ";"].includes(key)
                          ? "flex size-10 items-center justify-center rounded-lg border bg-accent font-mono font-semibold text-accent-foreground"
                          : "flex size-10 items-center justify-center rounded-lg border bg-background font-mono"
                    }
                  >
                    {key}
                  </kbd>
                ))}
              </div>
            ))}
            <div className="flex h-10 items-center justify-center rounded-lg border bg-muted font-mono text-xs uppercase tracking-wide">
              space bar
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            F and J are outlined; the other home-row keys are highlighted.
          </p>
        </div>
        <p>
          The finger-to-key assignments are a convention, not a legal rule. The
          useful part is returning to a known position after each reach so that
          your hand does not drift.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <Monitor className="size-5 text-primary" aria-hidden="true" />
          Set up for attention
        </h2>
        <ul>
          <li>Place the keyboard close enough that your elbows are not stretched forward.</li>
          <li>Keep your wrists roughly level rather than bent upward or resting on a hard edge.</li>
          <li>Put the screen near eye level and reduce direct glare where you can.</li>
          <li>Take a short break when your hands or attention feel tired.</li>
          <li>Trust the text on screen; looking down to find every key makes the exercise harder to repeat.</li>
        </ul>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-bold">Use the accuracy settings deliberately</h2>
        <p>
          Backspace is available by default, so you can correct mistakes as you
          notice them. Strict mode blocks Backspace and Delete for an attempt.
          Both modes count mistaken entry events, so enabling strict mode
          changes what you can fix, not how mistakes are recorded.
        </p>
        <p>
          Case-sensitive mode is on by default. Turn it off if you want an
          uppercase and lowercase version of the same letter to count as a
          match. The settings used for a result are stored with that result.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="flex items-center gap-2 text-xl font-bold">
          <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
          Practise in short, repeatable blocks
        </h2>
        <p>
          A five-minute session that you actually finish is easier to repeat
          than an hour you abandon. Start at a pace where you can keep your
          stated accuracy, then try a slightly faster attempt. Compare results
          from the same exercise or stage rather than unrelated sessions.
        </p>
        <p>
          The dashboard shows the thresholds for each stage. Free practice is
          separate by design; it is useful for warm-ups and custom drills, but
          it cannot satisfy a curriculum unlock.
        </p>
        <div className="rounded-xl border bg-card p-4">
          <p className="text-sm">
            Ready to practise?{" "}
            <Link href="/learn">Open the curriculum</Link> or{" "}
            <Link href="/practice">try free practice</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
