"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="shell max-w-2xl py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        Something went wrong
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">
        This page could not be rendered
      </h1>
      <p className="mt-3 text-muted-foreground">
        No typing data was submitted to a server. You can retry the page or
        return to the dashboard.
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Reference: {error.digest}
        </p>
      )}
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          Try again
        </button>
        <Link
          href="/learn"
          className="inline-flex h-11 items-center justify-center rounded-full border px-5 font-semibold hover:bg-muted"
        >
          Dashboard
        </Link>
      </div>
    </div>
  );
}
