const rows = [
  {
    theirs: "One curriculum for everyone",
    ours: "A path built from one real person's actual career",
  },
  {
    theirs: "Grades and exams",
    ours: "Stages you actually clear, watched over as you go",
  },
  {
    theirs: "A degree that says you attended",
    ours: "A certification that shows exactly how you developed",
  },
  {
    theirs: "You graduate and you're on your own",
    ours: "You graduate, get certified, and can get paid to train the next wave",
  },
];

export function WhyDifferent() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          Being honest about it
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
          How this is actually different
          <br className="hidden md:block" /> from traditional education.
        </h2>

        <div className="mt-14 overflow-hidden rounded border border-border">
          <div className="grid grid-cols-2 border-b border-border bg-surface">
            <div className="px-6 py-4 font-mono text-xs uppercase tracking-widest text-muted">
              Traditional education
            </div>
            <div className="px-6 py-4 font-mono text-xs uppercase tracking-widest text-primary">
              Onliversity
            </div>
          </div>
          {rows.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-2 ${i !== rows.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="px-6 py-5 text-sm text-muted">{row.theirs}</div>
              <div className="px-6 py-5 text-sm text-foreground">{row.ours}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
