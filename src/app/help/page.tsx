import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Help and methodology",
  description:
    "How TypeFlow calculates WPM and accuracy, how strict mode works, and what is stored in your browser.",
};

const faqs = [
  {
    question: "How is gross WPM calculated?",
    answer:
      "Gross WPM is the number of entry events divided by five (the standard word length) and then divided by elapsed minutes. An entry event is an inserted character that was compared with the target. Backspaces and other deletions are not entry events.",
  },
  {
    question: "How is net WPM different?",
    answer:
      "Net WPM uses correct entry events instead of all entry events. A character typed incorrectly and later corrected still affects keystroke accuracy, while the final text can be fully correct.",
  },
  {
    question: "What is keystroke accuracy?",
    answer:
      "Keystroke accuracy is correct entry events divided by all entry events, as a percentage. It measures the typing process, including mistakes that you later corrected.",
  },
  {
    question: "What is final-text accuracy?",
    answer:
      "Final-text accuracy compares the text you ended with to the target text, position by position. It does not award credit for text you have not typed, so it falls when a timed session ends early.",
  },
  {
    question: "How are mistakes counted?",
    answer:
      "Every wrong entry event at a position is recorded. A mistake is corrected when the final character at that position matches the target, and uncorrected when it still does not. The result shows both counts.",
  },
  {
    question: "Can I use backspace?",
    answer:
      "Yes, by default. Turn on strict mode before you start to block Backspace and Delete. The engine still counts any mistaken entry that happened before you corrected it.",
  },
  {
    question: "When does the timer start?",
    answer:
      "The timer starts with your first inserted character, not when the page loads. It uses performance.now(), so delayed callbacks or a hidden tab do not change the measured duration.",
  },
  {
    question: "What happens when a countdown reaches zero?",
    answer:
      "A countdown session ends once with the status time_expired. The result describes the text completed so far. Timed-out sessions are stored for your activity history but do not count toward stage unlocking.",
  },
  {
    question: "Is my typing sent anywhere?",
    answer:
      "No. Metrics are calculated in your browser. Progress and preferences are stored in localStorage on this device. There are no accounts, analytics scripts, advertising scripts, or remote progress APIs in this version.",
  },
  {
    question: "How do I delete my data?",
    answer:
      "Open the learning dashboard and use Delete all local data. You can also export a JSON copy first or reset only the journey while keeping preferences.",
  },
  {
    question: "Why is the next stage locked?",
    answer:
      "Stages unlock in order. A stage is passed when enough distinct exercises are completed at its published final-text and keystroke accuracy thresholds. Free practice and custom sessions do not unlock stages.",
  },
  {
    question: "Does TypeFlow provide certificates?",
    answer:
      "No. There are no certificates, rankings, or professional credentials. The numbers are practice measurements only.",
  },
];

export default function HelpPage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Help
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          How the measurements work
        </h1>
        <p className="mt-3 text-muted-foreground">
          These answers describe the implemented engine, not a marketing
          estimate. If a figure is shown, the same rules produced it.
        </p>
      </header>

      <div className="mt-8 space-y-3">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-xl border bg-card p-4">
            <summary className="cursor-pointer font-semibold">
              {faq.question}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border bg-card p-5">
        <h2 className="text-lg font-bold">Keyboard reference</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          TypeFlow content is authored for the US QWERTY layout. Other layouts
          still work, but the finger guidance in early stages assumes QWERTY.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Need step-by-step practice advice? Read the{" "}
          <Link href="/instructions">typing guide</Link>. For data controls, see
          the <Link href="/learn">dashboard</Link>.
        </p>
      </div>
    </div>
  );
}
