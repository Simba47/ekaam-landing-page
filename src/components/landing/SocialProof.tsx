export function SocialProof() {
  const items = [
    "Telugu Creators",
    "Hindi Creators",
    "Tamil Creators",
    "YouTube Shorts",
    "Instagram Reels",
    "Long-form YouTube",
    "Independent Filmmakers",
    "Podcast Hosts",
  ];
  const loop = [...items, ...items];

  return (
    <section className="py-12 border-y border-border/50 bg-background/50">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
        Trusted by Telugu, Hindi & Tamil creators across India
      </p>
      <div className="relative overflow-hidden mask-fade">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {loop.map((label, i) => (
            <span
              key={i}
              className="text-lg md:text-xl text-muted-foreground/70 font-medium"
            >
              {label} <span className="mx-4 text-brand-amber">✦</span>
            </span>
          ))}
        </div>
      </div>
      <style>{`
        .mask-fade {
          mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
}
