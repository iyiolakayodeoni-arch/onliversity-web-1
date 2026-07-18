import Link from "next/link";
import { Logo, LogoSplash } from "@/components/Logo";
import { SignupForm } from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-grid">
      <div className="glow-primary pointer-events-none fixed inset-0" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl grid-cols-1 md:grid-cols-2">
        {/* Left — brand / sell panel, hidden on small screens */}
        <div className="hidden flex-col items-center justify-between border-r border-border px-12 py-12 md:flex">
          <Link href="/" className="flex w-full items-center gap-3">
            <Logo size={36} />
            <span className="font-display text-lg font-bold tracking-tight">
              ONLIVERSITY
            </span>
          </Link>

          {/* Splash-style logo display */}
          <div className="flex flex-col items-center">
            <LogoSplash size={180} />
            <p className="mt-8 max-w-xs text-center font-mono text-xs uppercase tracking-[0.25em] text-primary">
              AI-Powered eFootball Coaching
            </p>
            <p className="mt-2 max-w-xs text-center font-mono text-xs uppercase tracking-[0.25em] text-muted">
              for Mobile Esports Players
            </p>
          </div>

          <div className="w-full text-center">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted/60">
              © {new Date().getFullYear()} Onliversity
            </p>
          </div>
        </div>

        {/* Right — the form */}
        <div className="flex flex-col justify-center px-6 py-16 md:px-16">
          {/* Mobile splash logo */}
          <div className="mb-8 flex flex-col items-center md:hidden">
            <LogoSplash size={120} />
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
              AI-Powered eFootball Coaching
            </p>
            <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              for Mobile Esports Players
            </p>
          </div>

          <Link href="/" className="mb-6 flex items-center justify-center gap-3 md:hidden">
            <Logo size={30} />
            <span className="font-display text-lg font-bold tracking-tight">
              ONLIVERSITY
            </span>
          </Link>

          <div className="mx-auto w-full max-w-sm">
            <div className="text-center md:text-left">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary md:hidden">
                Join the waitlist
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight md:mt-0">
                Secure your spot
              </h2>
              <p className="mt-2 text-sm text-muted">
                App launches January 1, 2027. Get in early.
              </p>
            </div>

            <div className="mt-8 rounded border border-border bg-surface-elevated p-6 shadow-[0_0_40px_-12px_rgba(57,255,106,0.15)] md:p-8">
              <SignupForm />
            </div>

            <Link
              href="/"
              className="mt-6 block text-center text-sm text-muted transition-colors hover:text-foreground"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
