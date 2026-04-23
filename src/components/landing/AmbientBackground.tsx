import { useMemo } from "react";

/**
 * AmbientBackground
 * Brand-tinted overlays, drifting orbs, sparkles, and a quiet voice waveform.
 * Sits behind all page content (z-0; main content uses higher z).
 */

export function AmbientBackground() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        left: (i * 53) % 100,
        top: (i * 29) % 100,
        delay: -((i * 0.7) % 10),
        duration: 5 + (i % 5) * 1.5,
        size: 2 + (i % 3),
      })),
    [],
  );

  const waveBars = useMemo(
    () =>
      Array.from({ length: 72 }).map((_, i) => ({
        delay: -((i * 0.07) % 2.4),
        height: 16 + ((i * 17) % 64),
      })),
    [],
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {/* Warm brand wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,107,26,0.08), rgba(255,201,75,0.04) 60%, transparent)",
        }}
      />

      {/* Drifting gradient orbs */}
      <div
        className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full blur-3xl animate-ambient-drift-1"
        style={{ background: "rgba(255, 107, 26, 0.18)" }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full blur-3xl animate-ambient-drift-2"
        style={{ background: "rgba(255, 166, 40, 0.14)" }}
      />
      <div
        className="absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full blur-3xl animate-ambient-drift-3"
        style={{ background: "rgba(255, 201, 75, 0.10)" }}
      />

      {/* Sparkle particles (embers) */}
      <div className="absolute inset-0">
        {sparkles.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full animate-sparkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              background: "rgba(255, 201, 75, 0.9)",
              boxShadow: `0 0 ${s.size * 4}px rgba(255,201,75,0.7)`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Voice waveform along the bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 flex items-end justify-center gap-[3px] px-6"
        style={{ opacity: 0.14 }}
      >
        {waveBars.map((b, i) => (
          <span
            key={i}
            className="w-[3px] rounded-full animate-wave-bar"
            style={{
              height: `${b.height}px`,
              background: "linear-gradient(to top, #FF6B1A, #FFC94B)",
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)",
        }}
      />
    </div>
  );
}
