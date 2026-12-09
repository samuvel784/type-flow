import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "TypeFlow stores practice progress and preferences in browser localStorage. This page lists exactly what is stored.",
};

export default function PrivacyPage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Privacy
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Privacy notice
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: 27 November 2026
        </p>
        <p className="mt-3 text-muted-foreground">
          This notice describes the behaviour of this build of TypeFlow. It does
          not describe a third-party deployment that has added other services.
        </p>
      </header>

      <section>
        <h2>Data stored in your browser</h2>
        <p>
          TypeFlow uses two localStorage keys. They are not HTTP cookies and are
          not sent with network requests.
        </p>
        <ul>
          <li>
            <strong>typeflow.progress.v1</strong>: a versioned record containing
            your session results and preferences. A session result includes the
            session id, mode, challenge slug and title, stage id, status, start
            and end timestamps, duration, character counts, entry counts,
            corrected and uncorrected mistake counts, WPM figures, accuracy
            figures, and the strict/case settings used.
          </li>
          <li>
            <strong>typeflow.theme.v1</strong>: one of &quot;light&quot;,
            &quot;dark&quot;, or &quot;system&quot;.
          </li>
        </ul>
        <p>
          At most 500 session records are kept. When the limit is reached, the
          oldest records are removed by the storage code.
        </p>
      </section>

      <section>
        <h2>What is not collected</h2>
        <ul>
          <li>No account, name, email address, or profile is required.</li>
          <li>No typing text is sent to a TypeFlow server.</li>
          <li>No analytics, advertising, or session-replay scripts are loaded.</li>
          <li>No third-party fonts, icons, or images are requested at runtime.</li>
          <li>No location, camera, microphone, or payment permission is requested.</li>
        </ul>
        <p>
          The app is served by whatever host you use to open it. That host may
          keep ordinary web-server logs, which are outside TypeFlow&apos;s
          control and are not used by the app&apos;s own code.
        </p>
      </section>

      <section>
        <h2>Your controls</h2>
        <p>
          The <Link href="/learn">learning dashboard</Link> can export all stored
          progress as JSON, import a previous export, reset the journey while
          keeping preferences, or delete all local data. Clearing site data in
          your browser has the same effect as deletion.
        </p>
        <p>
          Exported files contain your session history and preferences. Treat them
          as personal records. TypeFlow does not upload them anywhere.
        </p>
      </section>

      <section>
        <h2>Children and sensitive data</h2>
        <p>
          TypeFlow is a general typing-practice tool. It does not ask for
          personal information. Do not paste sensitive text into the custom
          practice field; the text stays in the page, but it is still visible on
          your screen and may be captured by screen-sharing or browser
          extensions.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          This build does not publish a contact form. Contact options are listed
          on the <Link href="/contact">contact page</Link>. TypeFlow does not
          receive anything you send there; messages go to the linked portfolio
          site or to your email provider.
        </p>
      </section>
    </div>
  );
}
