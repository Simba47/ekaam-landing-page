import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AssembleLogo } from "./AssembleLogo";
import { ScriptPreviewAnimation } from "@/components/landing/ScriptPreviewAnimation";

export function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-24 overflow-hidden">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[900px] radial-glow" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-brand-orange/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-brand-gold/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Assembling logo */}
        <div className="flex justify-center mb-10">
          <AssembleLogo />
        </div>

        <h1
          className="display-font text-5xl md:text-7xl lg:text-8xl leading-[0.95] animate-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          Create More.
          <br />
          <span className="text-shimmer">Sound Like You.</span>
        </h1>

        <p
          className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-up"
          style={{ animationDelay: "260ms" }}
        >
          The AI that learns your voice, writes your scripts, and tells you how
          they'll perform — before you shoot a single second.
        </p>

        <div
          className="mt-10 flex flex-col items-center gap-4 animate-fade-up"
          style={{ animationDelay: "400ms" }}
        >
          <Button
            asChild
            size="lg"
            className="group bg-gradient-brand text-primary-foreground hover:opacity-95 transition-all hover:scale-[1.04] shadow-brand-glow-strong h-14 px-8 text-base font-semibold"
          >
            <a href="#cta">
              Build Your Style DNA Free
              <ArrowRight className="ml-1 size-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">
            First 100 creators get founding member pricing.{" "}
            <span className="text-gradient-brand font-medium">Locked for life.</span>
          </p>
        </div>

        <ScriptPreviewAnimation />
      </div>
    </section>
  );
}
