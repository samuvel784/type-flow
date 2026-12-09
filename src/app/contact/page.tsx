import type { Metadata } from "next";
import Link from "next/link";
import { Globe, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sam via portfolio or email.",
};

export default function ContactPage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Contact
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Contact me
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          This build includes no contact form or message relay. Use one of the
          following options. TypeFlow itself stores no contact data; anything
          you send goes to the linked site or your email provider.
        </p>
      </header>

      <ul className="mt-8 space-y-4">
        <li>
          <a
            href="https://portfolio-beta-sam.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 rounded-2xl border bg-card p-5 font-semibold transition-colors hover:border-primary hover:bg-muted"
          >
            <Globe className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Portfolio
              <span className="mt-1 block text-sm font-normal text-muted-foreground">
                https://portfolio-beta-sam.vercel.app
              </span>
              <span className="mt-2 block text-sm font-normal text-primary">
                Visit portfolio
              </span>
            </span>
          </a>
        </li>
        <li>
          <a
            href="mailto:samuvel072@gmail.com"
            className="flex items-start gap-4 rounded-2xl border bg-card p-5 font-semibold transition-colors hover:border-primary hover:bg-muted"
          >
            <Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Email
              <span className="mt-1 block text-sm font-normal text-muted-foreground">
                samuvel072@gmail.com
              </span>
              <span className="mt-2 block text-sm font-normal text-primary">
                Send an email
              </span>
            </span>
          </a>
        </li>
      </ul>

      <section className="mt-10">
        <h2>Useful links</h2>
        <ul>
          <li>
            <Link href="/help">Help and metric definitions</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy notice</Link>
          </li>
          <li>
            <Link href="/terms">Terms of use</Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
