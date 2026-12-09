import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "Terms for using this TypeFlow build. Practice metrics are not certifications.",
};

export default function TermsPage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Terms
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Terms of use
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Effective: 27 November 2026
        </p>
      </header>

      <section>
        <h2>1. What this service is</h2>
        <p>
          TypeFlow is a typing-practice interface. It measures entry events and
          produces results using the formulas described in the{" "}
          <a href="/help">help documentation</a>. Results are practice
          measurements, not professional assessments.
        </p>
      </section>

      <section>
        <h2>2. No certification</h2>
        <p>
          Completing a stage, reaching a WPM figure, or earning a “Mastery” label
          in this app does not create a certificate, credential, licence, or
          guarantee of employment. The labels describe progress under this
          app&apos;s own thresholds.
        </p>
      </section>

      <section>
        <h2>3. Acceptable use</h2>
        <ul>
          <li>Do not use the app to break the law or to interfere with another person&apos;s use.</li>
          <li>Do not attempt to disrupt the host, inject code, or bypass security headers.</li>
          <li>Do not represent yourself as certified by TypeFlow.</li>
        </ul>
      </section>

      <section>
        <h2>4. Content</h2>
        <p>
          The exercise passages and interface code are part of this project.
          They are marked Proprietary in the content metadata. Do not republish
          the exercise set as your own work without permission from the operator
          of the copy you received.
        </p>
      </section>

      <section>
        <h2>5. Local data and backups</h2>
        <p>
          Progress is stored in your browser. The operator cannot recover it if
          you clear site data, use a different browser, or lose the device. Use
          the export control on the dashboard if you want a backup. You are
          responsible for the contents of files you export.
        </p>
      </section>

      <section>
        <h2>6. Availability and warranty</h2>
        <p>
          This build is provided “as is” and “as available”. There is no promise
          of uninterrupted availability, data retention, fitness for a particular
          purpose, or error-free operation. To the extent permitted by law, the
          operator is not liable for indirect or consequential loss arising from
          use of the app.
        </p>
      </section>

      <section>
        <h2>7. Changes</h2>
        <p>
          These terms may be updated with the app. The date at the top of this
          page is the effective date of this version. If a deployment adds
          accounts, payments, analytics, or advertising, those features need
          their own accurate disclosures.
        </p>
      </section>
    </div>
  );
}
