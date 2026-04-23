import { Reveal } from "./Reveal";

export function Solution() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute inset-0 -z-10 radial-glow opacity-60" />
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-amber mb-6">
            The Solution
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="display-font text-5xl md:text-7xl leading-[1.02]">
            Meet <span className="text-shimmer">Ekaam AI.</span>
            <br />
            The First AI Built Around Your Voice.
          </h2>
        </Reveal>
        <Reveal delay={250}>
          <div className="mt-8 space-y-2 text-lg text-muted-foreground">
            <p>Not a template engine. Not a generic script generator.</p>
            <p className="text-foreground">An AI that studies you — and writes like you.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
