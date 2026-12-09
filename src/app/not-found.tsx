import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell max-w-2xl py-20 text-center">
      <p className="font-mono text-6xl font-black text-primary">404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
        That page does not exist
      </h1>
      <p className="mt-3 text-muted-foreground">
        Check the exercise address or browse the curriculum from the dashboard.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/learn"
          className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          Learning dashboard
        </Link>
        <Link
          href="/challenges"
          className="inline-flex h-11 items-center justify-center rounded-full border px-5 font-semibold hover:bg-muted"
        >
          Exercise library
        </Link>
      </div>
    </div>
  );
}
