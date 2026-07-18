const stages = [
  { n: "01", name: "Matched", note: "Matched to a real pro based on how you actually play." },
  { n: "02", name: "Grassroots", note: "Start exactly where they started — same line, no shortcuts." },
  { n: "03", name: "Breakthrough", note: "Walk their real turning points, stage by stage." },
  { n: "04", name: "Pro Season Ready", note: "An AI coach, in their voice, watches your progress the whole way." },
  { n: "05", name: "Certified", note: "Finish with a real, dated record — not a badge." },
  { n: "06", name: "Partner", note: "Train the next wave and keep 80% of every session. Onliversity takes 20%.", isPartner: true },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
          How it works
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight md:text-4xl">
          You don&apos;t get a lesson plan.
          <br />
          You get someone&apos;s real path.
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Every learner is matched to a role model — a real player — and
          walks the exact path they took to go pro. Every user on that path
          walks the same real stages.
        </p>

        {/* The Journey roadmap — the product's core mechanic, shown as the page's signature element */}
        <div className="mt-16">
          <div className="relative">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-border-bright md:block" />
            <div className="grid grid-cols-1 gap-10 md:grid-cols-6 md:gap-3">
              {stages.map((stage) => {
                const isAccent = "isPartner" in stage;
                return (
                  <div key={stage.n} className="relative flex flex-col items-start md:items-center">
                    <div
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border font-mono text-xs ${
                        isAccent
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-primary bg-background text-primary"
                      }`}
                    >
                      {stage.n}
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold md:text-center">
                      {stage.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted md:text-center">
                      {stage.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Partnership callout — makes the 80/20 split explicit and unmissable */}
        <div className="mt-14 rounded border border-accent/40 bg-accent/5 p-6 md:flex md:items-center md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              The Onliversity Partnership
            </p>
            <p className="mt-2 max-w-lg text-sm text-muted">
              Once you&apos;re certified, you can train the next generation of
              learners under the Onliversity name — while still building your
              own career.
            </p>
          </div>
          <div className="mt-5 flex items-center gap-4 md:mt-0">
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-accent">80%</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">You keep</p>
            </div>
            <div className="h-8 w-px bg-border-bright" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-muted">20%</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Onliversity</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
