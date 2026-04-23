import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section id="cta" className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[800px] radial-glow opacity-90" />
      </div>
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <h2 className="display-font text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
            Your Audience Didn't <br />
            Subscribe to an AI. <br />
            <span className="text-shimmer">They Subscribed to You.</span>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground">
            Make sure every script sounds like it.
          </p>
        </Reveal>
        <Reveal delay={250}>
          <div className="mt-12 flex flex-col items-center gap-4">
            <Button
              asChild
              size="lg"
              className="group bg-gradient-brand text-primary-foreground hover:opacity-95 transition-all hover:scale-[1.04] shadow-brand-glow-strong h-16 px-10 text-lg font-semibold"
            >
              <a href="#top">
                Build Your Style DNA Free
                <ArrowRight className="ml-1 size-6 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <p className="text-sm text-muted-foreground">
              No credit card required for free trial
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
