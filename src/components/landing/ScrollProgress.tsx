import { useEffect, useRef, useState } from "react";
import { SCROLL_NAV_EVENT } from "./Nav";
import { cn } from "@/lib/utils";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0); // 0..100
  const [active, setActive] = useState(false);
  const rafRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function start(e: Event) {
      const detail = (e as CustomEvent<{ duration: number }>).detail;
      const duration = detail?.duration ?? 800;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);

      setActive(true);
      setProgress(0);

      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        // easeOutCubic — fast start, gentle finish (matches scroll feel)
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(eased * 100);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          // Hold at full for a beat, then fade
          fadeTimerRef.current = setTimeout(() => {
            setActive(false);
            // Reset progress after the fade completes so it can grow again next time
            setTimeout(() => setProgress(0), 350);
          }, 200);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    }

    window.addEventListener(SCROLL_NAV_EVENT, start);
    return () => {
      window.removeEventListener(SCROLL_NAV_EVENT, start);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        "fixed top-0 inset-x-0 z-[60] h-[3px] pointer-events-none transition-opacity duration-300",
        active ? "opacity-100" : "opacity-0",
      )}
    >
      <div
        className="h-full bg-gradient-brand shadow-[0_0_12px_rgba(255,166,40,0.7)] transition-[width] duration-75 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
