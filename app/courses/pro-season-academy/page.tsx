import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PitchPattern } from "@/components/PitchPattern";
import { ProfilePreview } from "@/components/ProfilePreview";
import { AppBadges } from "@/components/AppBadges";
import { EsportsIcon, Logo } from "@/components/Logo";

export default function ProSeasonAcademyPage({
  searchParams,
}: {
  searchParams: { username?: string };
}) {
  const username = searchParams.username ?? "";

  return (
    <main className="min-h-screen">
      <Nav />

      {/* Hero — esports-themed, built on the pitch motif rather than any
          third-party FC Mobile artwork or logos */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <PitchPattern />
        <div className="glow-primary pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="mb-6 flex justify-center">
            <Logo size={56} centerIcon={<EsportsIcon />} />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            Esports · Built for FC Mobile players
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Pro Season Academy
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-muted">
            You&apos;re not signing up for a course. You&apos;re stepping
            onto a real, structured path — the same one a real pro walked to
            go from grassroots to Pro Season.
          </p>
        </div>
      </section>

      {/* Your profile + the app, side by side */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              You&apos;re in
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">
              This is your seat.
            </h2>
            <p className="mt-3 text-sm text-muted">
              Your profile is reserved. The moment Pro Season Academy is
              live in the app, this is exactly where you&apos;ll pick up —
              matched to your role model, at Stage 01.
            </p>
            <div className="mt-8">
              <ProfilePreview username={username} />
            </div>
          </div>

          <div>
            <div className="rounded border border-border bg-surface-elevated p-8">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                Get the app
              </p>
              <h3 className="mt-3 font-display text-xl font-bold">
                Onliversity lives on your phone.
              </h3>
              <p className="mt-3 text-sm text-muted">
                Match scanning, your Journey roadmap, and your coach — all
                built for mobile. Available on iOS and Android.
              </p>
              <div className="mt-6">
                <AppBadges />
              </div>
              <p className="mt-4 text-xs text-muted/70">
                Not live yet — we&apos;ll email you the moment it is.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="border-b border-border bg-surface/40">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            What to expect
          </p>
          <h2 className="mt-3 max-w-lg font-display text-2xl font-bold tracking-tight">
            A serious path, not a side quest.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="font-mono text-xs text-primary">01</p>
              <p className="mt-2 font-display font-bold">Real matching</p>
              <p className="mt-1 text-sm text-muted">
                Your playstyle gets matched to a real FC Mobile pro — not a
                random assignment.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-primary">02</p>
              <p className="mt-2 font-display font-bold">Watched, not left alone</p>
              <p className="mt-1 text-sm text-muted">
                Post-match breakdowns and check-ins, in your coach&apos;s own
                voice, the whole way through.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-primary">03</p>
              <p className="mt-2 font-display font-bold">A real finish line</p>
              <p className="mt-1 text-sm text-muted">
                Certification you can actually show — and a path to get paid
                training the next wave.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <Link
            href="/#courses"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            ← See the rest of the Esports slate
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
