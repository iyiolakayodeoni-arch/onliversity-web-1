import { ReactNode } from "react";

/**
 * The Onliversity mark: a smooth neon-glowing infinity symbol with a clean
 * deliberate break in the centre. Two flowing loops that approach each other
 * but never quite meet — the gap is the break. Styled with a phosphor-green
 * glow to match the app splash screen aesthetic.
 */
export function Logo({
  size = 40,
  centerIcon,
  className = "",
}: {
  size?: number;
  centerIcon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="absolute inset-0"
        aria-hidden="true"
      >
        {/* Glow filter */}
        <defs>
          <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left loop — smooth flowing curve, ends short of center */}
        <path
          d="M 44 50 C 44 30, 28 22, 18 26 C 6 31, 4 48, 10 62 C 16 76, 30 78, 40 70 C 44 66, 44 58, 44 50"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#neon-glow)"
        />

        {/* Right loop — mirrors the left, offset so the two never meet.
            The clean gap between them IS the break. */}
        <path
          d="M 56 50 C 56 30, 72 22, 82 26 C 94 31, 96 48, 90 62 C 84 76, 70 78, 60 70 C 56 66, 56 58, 56 50"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#neon-glow)"
        />
      </svg>
      {centerIcon && (
        <div
          className="relative flex items-center justify-center"
          style={{ width: size * 0.3, height: size * 0.3 }}
        >
          {centerIcon}
        </div>
      )}
    </div>
  );
}

/** Large splash-screen version with extra glow and floating dots */
export function LogoSplash({ size = 200 }: { size?: number }) {
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="absolute inset-0"
        aria-hidden="true"
      >
        <defs>
          {/* Strong neon glow for splash */}
          <filter id="neon-glow-lg" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur3" />
            <feMerge>
              <feMergeNode in="blur3" />
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Subtle reflection gradient */}
          <linearGradient id="reflection" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Reflection below the logo */}
        <g transform="translate(0, 105) scale(1, -0.35)" opacity="0.25">
          <path
            d="M 88 100 C 88 60, 56 44, 36 52 C 12 62, 8 96, 20 124 C 32 152, 60 156, 80 140 C 88 132, 88 116, 88 100"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 112 100 C 112 60, 144 44, 164 52 C 188 62, 192 96, 180 124 C 168 152, 140 156, 120 140 C 112 132, 112 116, 112 100"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>

        {/* Floating dots / particles */}
        <circle cx="30" cy="35" r="2" fill="var(--color-primary)" opacity="0.6">
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="170" cy="45" r="1.5" fill="var(--color-primary)" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="160" cy="160" r="2" fill="var(--color-primary)" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="45" cy="155" r="1" fill="var(--color-primary)" opacity="0.3">
          <animate attributeName="opacity" values="0.1;0.6;0.1" dur="5s" repeatCount="indefinite" />
        </circle>
        <circle cx="100" cy="25" r="1.5" fill="var(--color-primary)" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.5;0.2" dur="4.5s" repeatCount="indefinite" />
        </circle>

        {/* Left loop — large splash version */}
        <path
          d="M 88 100 C 88 60, 56 44, 36 52 C 12 62, 8 96, 20 124 C 32 152, 60 156, 80 140 C 88 132, 88 116, 88 100"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="10"
          strokeLinecap="round"
          filter="url(#neon-glow-lg)"
        />

        {/* Right loop — mirrors left, clean gap in the center */}
        <path
          d="M 112 100 C 112 60, 144 44, 164 52 C 188 62, 192 96, 180 124 C 168 152, 140 156, 120 140 C 112 132, 112 116, 112 100"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="10"
          strokeLinecap="round"
          filter="url(#neon-glow-lg)"
        />
      </svg>
    </div>
  );
}

/** Pro Season Academy — FC Mobile */
export function EsportsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="var(--color-accent)" />
    </svg>
  );
}

/** Fire Royale Academy — Free Fire */
export function FireRoyaleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <path
        d="M12 2 C12 8, 6 9, 6 15 C6 19, 9 22, 12 22 C15 22, 18 19, 18 15 C18 11, 15 11, 15 7 C15 7, 12 8, 12 2 Z"
        fill="var(--color-accent)"
      />
    </svg>
  );
}

/** Duty Squad Academy — Call of Duty */
export function DutySquadIcon() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="var(--color-accent)" strokeWidth="2" />
      <line x1="12" y1="1" x2="12" y2="6" stroke="var(--color-accent)" strokeWidth="2" />
      <line x1="12" y1="18" x2="12" y2="23" stroke="var(--color-accent)" strokeWidth="2" />
      <line x1="1" y1="12" x2="6" y2="12" stroke="var(--color-accent)" strokeWidth="2" />
      <line x1="18" y1="12" x2="23" y2="12" stroke="var(--color-accent)" strokeWidth="2" />
      <circle cx="12" cy="12" r="2" fill="var(--color-accent)" />
    </svg>
  );
}
