import { useEffect, useState } from "react";
import logo from "@/assets/ekaam-logo.png";
import { cn } from "@/lib/utils";

/**
 * AssembleLogo
 * 12 shards fly in from random directions and converge into the logo.
 * After assembly, the logo gets a soft glow + idle float (no spin).
 */
export function AssembleLogo() {
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    // Trigger after first paint so the initial transforms are applied
    const t = requestAnimationFrame(() => {
      setTimeout(() => setAssembled(true), 60);
    });
    return () => cancelAnimationFrame(t);
  }, []);

  // Pre-computed shard positions (angle around circle + distance + rotation)
  const shards = Array.from({ length: 14 }).map((_, i) => {
    const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.3 : -0.3);
    const distance = 220 + (i % 4) * 60;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    const rot = (i % 2 ? 1 : -1) * (120 + i * 18);
    const size = 6 + (i % 5) * 3;
    const delay = i * 45;
    const hue = i % 3 === 0 ? "var(--brand-orange)" : i % 3 === 1 ? "var(--brand-amber)" : "var(--brand-gold)";
    return { x, y, rot, size, delay, hue, i };
  });

  return (
    <div className="relative h-32 w-32 md:h-40 md:w-40">
      {/* Shards converging */}
      {shards.map((s) => (
        <span
          key={s.i}
          aria-hidden
          className="absolute left-1/2 top-1/2 rounded-[2px] will-change-transform"
          style={{
            width: `${s.size}px`,
            height: `${s.size * 0.4}px`,
            background: s.hue,
            boxShadow: `0 0 12px ${s.hue}`,
            transform: assembled
              ? `translate(-50%, -50%) rotate(0deg) scale(0)`
              : `translate(calc(-50% + ${s.x}px), calc(-50% + ${s.y}px)) rotate(${s.rot}deg) scale(1)`,
            opacity: assembled ? 0 : 1,
            transition: `transform 1100ms cubic-bezier(0.22, 1, 0.36, 1) ${s.delay}ms, opacity 400ms ease-out ${s.delay + 800}ms`,
          }}
        />
      ))}

      {/* Burst flash at the moment of assembly */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 rounded-full pointer-events-none",
          "bg-[radial-gradient(circle,rgba(255,180,80,0.7),transparent_60%)]",
          "transition-all duration-700 ease-out",
          assembled ? "opacity-0 scale-150" : "opacity-0 scale-50",
        )}
        style={{
          transitionDelay: assembled ? "900ms" : "0ms",
          opacity: assembled ? 0 : 0,
          animation: assembled ? "burst 700ms ease-out 900ms" : undefined,
        }}
      />

      {/* The logo itself */}
      <img
        src={logo}
        alt="Ekaam AI logo"
        className={cn(
          "absolute inset-0 h-full w-full object-contain transition-all ease-out",
          "drop-shadow-[0_0_30px_rgba(255,140,40,0.55)]",
          assembled
            ? "opacity-100 scale-100 blur-0 animate-float-slow"
            : "opacity-0 scale-50 blur-md",
        )}
        style={{
          transitionDuration: "900ms",
          transitionDelay: assembled ? "850ms" : "0ms",
        }}
      />

      {/* Soft halo after assembly */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-[-20%] rounded-full bg-gradient-brand blur-3xl -z-10 transition-opacity duration-1000",
          assembled ? "opacity-30 animate-pulse-glow" : "opacity-0",
        )}
        style={{ transitionDelay: assembled ? "900ms" : "0ms" }}
      />
    </div>
  );
}
