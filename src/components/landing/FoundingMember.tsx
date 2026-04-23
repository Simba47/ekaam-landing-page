import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Reveal } from "./Reveal";
import { useInView } from "@/hooks/use-in-view";
import { useCountUp } from "@/hooks/use-count-up";
import { useEffect, useState } from "react";

export function FoundingMember() {
  const { ref, inView } = useInView();
  const remaining = useCountUp(87, inView, 1800);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setProgress(13), 200); // 13/100 remaining-inverse... showing 13% claimed
      return () => clearTimeout(t);
    }
  }, [inView]);

  return (
    <section id="founding" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card/40 to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] radial-glow" />
      </div>
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-brand-amber mb-6 animate-pulse-soft">
            Founding Member Offer
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="display-font text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
            100 Spots. <br />
            <span className="text-shimmer">Locked Forever.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-8 space-y-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            <p>We're giving the first 100 creators founding member pricing for life.</p>
            <p>Not a trial. Not a promo.</p>
            <p>
              You pay the founding price today —{" "}
              <span className="text-foreground">you pay that price forever.</span>
            </p>
            <p>No matter how we grow. No matter what we charge tomorrow.</p>
            <p className="text-brand-amber font-medium">This offer does not come back.</p>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 max-w-md mx-auto">
            <div className="flex justify-between items-baseline mb-3">
              <span className="text-sm text-muted-foreground">Spots remaining</span>
              <span className="display-font text-3xl text-gradient-brand animate-pulse-soft">
                {remaining}
              </span>
            </div>
            <div className="relative h-3 rounded-full bg-secondary overflow-hidden border border-border/60">
              <div
                className="h-full bg-gradient-brand transition-all duration-[1800ms] ease-out shadow-brand-glow"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground text-right">
              13 of 100 claimed
            </p>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <Button
            asChild
            size="lg"
            className="mt-10 group bg-gradient-brand text-primary-foreground hover:opacity-95 transition-all hover:scale-[1.04] shadow-brand-glow-strong h-14 px-8 text-base font-semibold"
          >
            <a href="#cta">
              Claim Your Founding Member Spot
              <ArrowRight className="ml-1 size-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
