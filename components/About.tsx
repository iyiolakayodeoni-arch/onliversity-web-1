export function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
            About Onliversity
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Talent isn&apos;t the problem.
            <br />
            Structure is.
          </h2>
        </div>
        <div className="space-y-5 text-muted">
          <p>
            Kids get selected for real tournaments. They get real sponsorship
            interest, real chances to go pro. And they still get told to put
            it down and focus on their books — not because the talent
            isn&apos;t real, but because nothing around it has ever looked
            structured enough to take seriously.
          </p>
          <p className="text-foreground">
            Onliversity is that structure. A real university — built for
            esports, content creation, and the other creative paths that
            never had an institution behind them.
          </p>
          <p>
            Esports is first. It won&apos;t be the only one.
          </p>
        </div>
      </div>
    </section>
  );
}
