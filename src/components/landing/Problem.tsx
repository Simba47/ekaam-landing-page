import { Reveal } from "./Reveal";

export function Problem() {
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 md:gap-20">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-amber mb-6">
            The Problem
          </p>
          <h2 className="display-font text-4xl md:text-6xl leading-[1]">
            You're Not Running Out of Ideas.{" "}
            <span className="text-gradient-brand">You're Running Out of Time.</span>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed pt-2">
            <p>Every week you lose hours to scripting.</p>
            <p>
              You open an AI tool. You get content back.{" "}
              <span className="text-foreground">And it sounds completely wrong.</span>
            </p>
            <p>Too formal. Too generic. Too foreign.</p>
            <p>Not your slang. Not your energy. Not the voice your audience subscribed to.</p>
            <p>
              So you spend more hours fixing it — or you post it anyway and watch
              it underperform without knowing why.
            </p>
            <p className="text-foreground font-medium pt-2">
              You're not a bad creator. You're using the wrong tools.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
