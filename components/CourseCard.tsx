import { ReactNode } from "react";
import { Logo } from "./Logo";

export function CourseCard({
  name,
  subtitle,
  icon,
  status,
  size = "default",
}: {
  name: string;
  subtitle: string;
  icon: ReactNode;
  status: "live" | "coming-soon";
  size?: "default" | "compact";
}) {
  const isLive = status === "live";
  const isCompact = size === "compact";
  return (
    <div
      className={`group relative overflow-hidden rounded border p-6 transition-all ${
        isLive
          ? "border-primary/40 bg-surface-elevated hover:border-primary hover:shadow-[0_0_24px_-6px_rgba(57,255,106,0.35)]"
          : "border-border bg-surface/30"
      } ${isCompact ? "opacity-60" : ""}`}
    >
      {!isLive && !isCompact && (
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px]" />
      )}
      <div className="relative">
        <Logo size={isCompact ? 36 : 44} centerIcon={icon} />
        <h3 className={`mt-4 font-display font-bold ${isCompact ? "text-base" : "text-lg"}`}>
          {name}
        </h3>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
        <span
          className={`mt-5 inline-block rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
            isLive ? "bg-primary/10 text-primary" : "bg-border text-muted"
          }`}
        >
          {isLive ? "Live now" : "Coming soon"}
        </span>
      </div>
    </div>
  );
}
