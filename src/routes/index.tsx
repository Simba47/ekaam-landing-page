import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { ScrollProgress } from "@/components/landing/ScrollProgress";
import { AmbientBackground } from "@/components/landing/AmbientBackground";
import { Hero } from "@/components/landing/Hero";
import { SocialProof } from "@/components/landing/SocialProof";
import { Problem } from "@/components/landing/Problem";
import { Solution } from "@/components/landing/Solution";
import { Features } from "@/components/landing/Features";
import { FoundingMember } from "@/components/landing/FoundingMember";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ekaam AI — Create More. Sound Like You." },
      {
        name: "description",
        content:
          "The AI that learns your voice, writes your scripts, and predicts how they'll perform — before you shoot a single second. Built for Indian creators.",
      },
      { property: "og:title", content: "Ekaam AI — Create More. Sound Like You." },
      {
        property: "og:description",
        content:
          "The first AI built around your voice. Style DNA, script generation, and performance prediction for Telugu, Hindi & Tamil creators.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <AmbientBackground />
      <main className="relative z-10 min-h-screen text-foreground antialiased">
        <ScrollProgress />
        <Nav />
        <Hero />
        <SocialProof />
        <Problem />
        <Solution />
        <Features />
        <FoundingMember />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}
