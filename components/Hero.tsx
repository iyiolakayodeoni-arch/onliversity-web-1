import Link from "next/link";
import { Logo } from "./Logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-grid">
      <div className="glow-primary pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:py-36">
        <div className="mb-8 flex justify-center">
          <Logo size={72} />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          The University for Creatives
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          A real path. A real coach.
          <br />
          A real certification.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-muted md:text-lg">
          Structured progression for the careers regular universities never
          built a syllabus for. Starting with Esports.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/signup"
            className="rounded bg-primary px-7 py-3 font-medium text-background transition-opacity hover:opacity-90"
          >
            Join the waitlist — launch Jan 1
          </Link>
          <a
            href="#how-it-works"
            className="rounded border border-border-bright px-7 py-3 font-medium text-foreground transition-colors hover:border-primary"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
