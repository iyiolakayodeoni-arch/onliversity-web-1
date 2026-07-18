import Link from "next/link";
import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={32} />
          <span className="font-display text-lg font-bold tracking-tight">
            ONLIVERSITY
          </span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#about" className="transition-colors hover:text-foreground">
            About
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-foreground">
            How it works
          </a>
          <a href="#courses" className="transition-colors hover:text-foreground">
            Courses
          </a>
        </nav>
        <Link
          href="/signup"
          className="rounded bg-primary px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Sign up
        </Link>
      </div>
    </header>
  );
}
