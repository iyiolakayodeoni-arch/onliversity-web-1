"use client";

import { useState, useEffect } from "react";

// Launch date: January 1, 2027 at midnight
const LAUNCH_DATE = new Date("2027-01-01T00:00:00").getTime();

function getTimeLeft() {
  const now = Date.now();
  const diff = Math.max(0, LAUNCH_DATE - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5">
      {blocks.map((b) => (
        <div key={b.label} className="flex flex-col items-center">
          <span
            className="font-mono text-3xl font-bold text-primary sm:text-5xl"
            style={{
              textShadow: "0 0 12px rgba(57, 255, 106, 0.5), 0 0 24px rgba(57, 255, 106, 0.2)",
              minWidth: "2.5ch",
              textAlign: "center",
            }}
          >
            {String(b.value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-widest text-muted sm:text-xs">
            {b.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SignupForm() {
  const [loading, setLoading] = useState(false);
  const [signedUp, setSignedUp] = useState(false);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [course, setCourse] = useState("pro-season-academy");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO (Phase 0/1): wire this up to the `profiles` / waitlist table in
    // Supabase. For now this is UI-only — no data is stored anywhere yet.
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSignedUp(true);
    }, 1500);
  }

  // Show countdown splash after sign up
  if (signedUp) {
    return (
      <div className="flex flex-col items-center text-center">
        {/* Success check */}
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-primary/10">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
          You're on the waitlist!
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          {username ? `${username}, ` : ""}your spot is secured. The app launches on{" "}
          <strong className="text-primary">January 1, 2027</strong>. Here's how long to wait:
        </p>

        <div className="my-8 w-full">
          <CountdownTimer />
        </div>

        {/* Progress bar showing time elapsed vs total wait */}
        <div className="w-full max-w-xs">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
            <div
              className="h-full rounded-full bg-primary transition-all duration-1000"
              style={{
                width: `${Math.min(100, ((Date.now() - new Date("2026-12-01").getTime()) / (LAUNCH_DATE - new Date("2026-12-01").getTime())) * 100)}%`,
                boxShadow: "0 0 8px rgba(57, 255, 106, 0.5)",
              }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-muted">
            <span>Promotion starts Dec 1</span>
            <span>Launch Jan 1</span>
          </div>
        </div>

        <p className="mt-8 text-xs text-muted/60">
          We'll email you as soon as the app is live. 🎮
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm text-muted">
          Email address
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded border border-border bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor="username" className="mb-2 block text-sm text-muted">
          Choose a username
        </label>
        <input
          id="username"
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="your-username"
          className="w-full rounded border border-border bg-surface px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted/50 focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor="course" className="mb-2 block text-sm text-muted">
          Which course are you here for?
        </label>
        <select
          id="course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full rounded border border-border bg-surface px-4 py-3 text-foreground outline-none transition-colors focus:border-primary"
        >
          <option value="pro-season-academy">
            Pro Season Academy (Esports · FC Mobile) — launching Jan 1
          </option>
          <option value="fire-royale-academy" disabled>
            Fire Royale Academy — coming soon
          </option>
          <option value="duty-squad-academy" disabled>
            Duty Squad Academy — coming soon
          </option>
          <option value="content-creation" disabled>
            Content Creation — coming soon
          </option>
          <option value="tech" disabled>
            Tech — coming soon
          </option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-primary py-3 font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Securing your spot…" : "Join the waitlist"}
      </button>

      <p className="text-center text-xs text-muted/60">
        🚀 App launches January 1, 2027 · Promotion starts December 1
      </p>
    </form>
  );
}
