import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Support",
  description:
    "This TypeFlow build does not process donations or payments.",
};

export default function DonatePage() {
  return (
    <div className="shell prose-page py-12 sm:py-16">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          Support
        </p>
        <h1 className="mt-1 flex items-center gap-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          <Heart className="size-7 text-primary" aria-hidden="true" />
          Donations are not set up here
        </h1>
      </header>

      <section>
        <h2>No payment processing is integrated</h2>
        <p>
          This build contains no payment gateway, donation link, or QR payment
          flow. It does not ask for money and cannot accept a payment. A QR image
          that was present in an earlier version has been removed from the
          interface because its recipient could not be verified from the
          codebase.
        </p>
      </section>

      <section>
        <h2>What you can do instead</h2>
        <p>
          Use the app, delete data you no longer need, and share accurate
          feedback with whoever operates your copy. If an operator later adds a
          donation feature, it should identify the recipient, the payment
          processor, the currency, and the refund policy before accepting money.
        </p>
        <p>
          See the <Link href="/contact">contact page</Link> for the limits of
          support in this build.
        </p>
      </section>
    </div>
  );
}
