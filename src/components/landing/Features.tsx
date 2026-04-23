import { Reveal } from "./Reveal";
import { useInView } from "@/hooks/use-in-view";
import { useCountUp } from "@/hooks/use-count-up";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function FeatureLabel({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="text-gradient-brand display-font text-2xl">{num}</span>
      <span className="h-px w-10 bg-gradient-brand opacity-60" />
      <span className="text-xs uppercase tracking-[0.2em] text-brand-amber">
        {label}
      </span>
    </div>
  );
}

function DnaWave() {
  const bars = Array.from({ length: 32 });
  return (
    <div className="flex items-end justify-center gap-1.5 h-40">
      {bars.map((_, i) => (
        <div
          key={i}
          className="w-1.5 rounded-full bg-gradient-brand animate-dna-wave"
          style={{
            height: `${30 + Math.sin(i * 0.6) * 40 + 30}%`,
            animationDelay: `${i * 60}ms`,
          }}
        />
      ))}
    </div>
  );
}

function StyleDNA() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <Reveal>
          <FeatureLabel num="01" label="Style DNA" />
          <h3 className="display-font text-4xl md:text-5xl leading-tight mb-6">
            Your Voice. <span className="text-gradient-brand">Trained Into the AI.</span>
          </h3>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Connect your YouTube or Instagram. Ekaam reads your last 100 videos —
              transcribes every word, maps your vocabulary, tracks your energy,
              captures your slang, understands how you open, how you close, and
              exactly how you talk to your audience.
            </p>
            <p>
              <span className="text-foreground font-medium">This is your Style DNA.</span>{" "}
              Your creative fingerprint — built once, improving forever.
            </p>
            <p className="text-foreground">No other tool does this.</p>
            <p>
              Every script Ekaam generates from here is written in your voice.
              Not a tone setting. Not a dropdown. Your actual fingerprint.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 radial-glow opacity-50" />
            <div className="relative">
              <DnaWave />
              <div className="mt-8 flex justify-between text-xs text-muted-foreground font-mono">
                <span>VOCAB MAPPED</span>
                <span>ENERGY TRACKED</span>
                <span>HOOK PATTERNS</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ScriptGen() {
  return (
    <section className="py-20 md:py-28 bg-card/30">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <Reveal delay={150} className="md:order-2">
          <FeatureLabel num="02" label="Script Generation" />
          <h3 className="display-font text-4xl md:text-5xl leading-tight mb-6">
            From Topic to Script. <br />
            <span className="text-gradient-brand">In 4 Minutes. In Your Voice.</span>
          </h3>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Type your topic. Choose your format — Reel, Short, or full YouTube.
              Hit generate.
            </p>
            <p>
              What comes back isn't a template with your name on it. It's a script
              with your hook structure, your vocabulary, your rhythm — the exact
              way you would have written it if you had unlimited time and zero
              writer's block.
            </p>
          </div>
        </Reveal>
        <Reveal className="md:order-1">
          <figure className="glass-card rounded-3xl p-8 md:p-10 relative">
            <div className="absolute -top-4 -left-4 text-7xl text-brand-amber/30 font-serif leading-none">
              "
            </div>
            <blockquote className="text-xl md:text-2xl leading-snug text-foreground/90 relative">
              I sent the Ekaam script and my own script to 10 people who follow me.{" "}
              <span className="text-gradient-brand">Seven couldn't tell the difference.</span>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-brand" />
              <div>
                <div className="text-sm font-medium">Telugu YouTuber</div>
                <div className="text-xs text-muted-foreground">Beta creator · 850K subs</div>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Metric({ label, value, suffix, start }: { label: string; value: number; suffix?: string; start: boolean }) {
  const v = useCountUp(value, start);
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
        {label}
      </div>
      <div className="display-font text-3xl md:text-4xl text-gradient-brand">
        {v.toLocaleString()}
        {suffix}
      </div>
    </div>
  );
}

function Performance() {
  const { ref, inView } = useInView();
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <Reveal>
          <FeatureLabel num="03" label="Performance Prediction" />
          <h3 className="display-font text-4xl md:text-5xl leading-tight mb-6">
            Know <span className="text-gradient-brand">Before You Post.</span>
          </h3>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>This is where things get interesting.</p>
            <p>
              Before you shoot a single frame — Ekaam runs your script against your
              Audience DNA. Who watches you. How they behave. What makes them stay.
              What makes them leave.
            </p>
            <p className="text-foreground">You're not posting blind anymore. You go in knowing.</p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div ref={ref} className="grid grid-cols-2 gap-4">
            <Metric label="Predicted views" value={142000} start={inView} />
            <Metric label="Engagement" value={9} suffix=".4%" start={inView} />
            <Metric label="Completion" value={68} suffix="%" start={inView} />
            <Metric label="Hook score" value={92} suffix="/100" start={inView} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Repurposing() {
  return (
    <section className="py-20 md:py-28 bg-card/30">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="text-gradient-brand display-font text-2xl">04</span>
            <span className="h-px w-10 bg-gradient-brand opacity-60" />
            <span className="text-xs uppercase tracking-[0.2em] text-brand-amber">
              Repurposing
            </span>
            <Badge className="bg-brand-amber/15 text-brand-amber border-brand-amber/30 hover:bg-brand-amber/20">
              Coming Soon
            </Badge>
          </div>
          <h3 className="display-font text-4xl md:text-6xl leading-[1.02] mb-6">
            One Long Video. <br />
            <span className="text-gradient-brand">Ten Reels. Twenty Minutes.</span>
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Upload any long-form video. Ekaam finds the highest-energy moments,
            cuts them, captions them, reformats for vertical — and hands you
            Reel-ready clips without touching a single timeline.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Features() {
  return (
    <div id="features" className={cn("relative")}>
      <StyleDNA />
      <ScriptGen />
      <Performance />
      <Repurposing />
    </div>
  );
}
