import Link from "next/link";
import { Logo, EsportsIcon } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-16 text-center">
        <Logo size={36} centerIcon={<EsportsIcon />} />
        <p className="max-w-sm text-sm text-muted">
          The university for creatives who learn differently, but still want
          structure.
        </p>
        <Link
          href="/signup"
          className="rounded bg-primary px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Sign up — be first in
        </Link>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted/60">
          © {new Date().getFullYear()} Onliversity
        </p>
      </div>
    </footer>
  );
}
