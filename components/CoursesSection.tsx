import { CourseCard } from "./CourseCard";
import { EsportsIcon, FireRoyaleIcon, DutySquadIcon } from "./Logo";

export function CoursesSection() {
  return (
    <section id="courses" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-24">
        {/* Esports — the main focus */}
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          Esports
        </p>
        <h2 className="mt-4 max-w-xl font-display text-3xl font-bold tracking-tight md:text-4xl">
          Where Onliversity starts.
        </h2>
        <p className="mt-3 max-w-lg text-sm text-muted">
          Three academies, one path structure, built game by game.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <CourseCard
            name="Pro Season Academy"
            subtitle="Built for FC Mobile players. Live now."
            icon={<EsportsIcon />}
            status="live"
          />
          <CourseCard
            name="Fire Royale Academy"
            subtitle="Built for Free Fire players. Launching 3 months after Onliversity opens."
            icon={<FireRoyaleIcon />}
            status="coming-soon"
          />
          <CourseCard
            name="Duty Squad Academy"
            subtitle="Built for Call of Duty players. Launching 3 months after Fire Royale."
            icon={<DutySquadIcon />}
            status="coming-soon"
          />
        </div>

        {/* Other tracks — dimmed, secondary, clearly not the focus yet */}
        <div className="mt-16 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Also on the way
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <CourseCard
              name="Content Creation"
              subtitle="Coming later."
              icon={<div className="h-full w-full rounded-full bg-muted/40" />}
              status="coming-soon"
              size="compact"
            />
            <CourseCard
              name="Tech"
              subtitle="Coming later."
              icon={<div className="h-full w-full rounded-full bg-muted/40" />}
              status="coming-soon"
              size="compact"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
