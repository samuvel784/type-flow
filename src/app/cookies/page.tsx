import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookies and local storage",
  description:
    "TypeFlow does not set HTTP cookies in this build. It uses two localStorage keys for progress and theme.",
};

export default function CookiesPage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Cookies
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Cookies and local storage
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: 27 November 2026
        </p>
      </header>

      <section>
        <h2>No HTTP cookies are set by TypeFlow</h2>
        <p>
          This build does not call <code>document.cookie</code> and does not set
          server-side cookies. There is no advertising, analytics, or consent
          cookie to manage. The site can therefore run without a cookie banner.
        </p>
      </section>

      <section>
        <h2>localStorage is used instead</h2>
        <p>
          localStorage is a browser storage area that remains until you or your
          browser deletes it. TypeFlow uses it for two purposes:
        </p>
        <ul>
          <li>
            <strong>Progress</strong> under{" "}
            <code>typeflow.progress.v1</code>, including session results and
            typing preferences.
          </li>
          <li>
            <strong>Theme</strong> under <code>typeflow.theme.v1</code>, so the
            light, dark, or system choice survives a reload without a flash.
          </li>
        </ul>
      </section>

      <section>
        <h2>Managing or deleting it</h2>
        <p>
          Use the data controls on the <Link href="/learn">dashboard</Link> to
          export, reset, or delete TypeFlow&apos;s localStorage records. Your
          browser&apos;s site-data settings can also clear them. Deleting the
          records removes your saved sessions and preferences; it does not affect
          the exercise content.
        </p>
      </section>

      <section>
        <h2>Third parties</h2>
        <p>
          This build loads no third-party advertising or analytics frames. The
          logo and QR assets are served from the same origin. Check the{" "}
          <Link href="/privacy">privacy notice</Link> for the complete data
          description.
        </p>
      </section>
    </div>
  );
}
