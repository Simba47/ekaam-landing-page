import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/**
 * PageTransition
 * Wraps route children with a fade + slide-up transition that runs
 * on initial mount AND every time the matched route location changes.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const location = useRouterState({ select: (s) => s.location.pathname });
  const [shown, setShown] = useState(false);
  const [key, setKey] = useState(location);

  useEffect(() => {
    // Reset, then re-show on next frame so the transition replays.
    setShown(false);
    setKey(location);
    const id = requestAnimationFrame(() => {
      // Small delay so paint registers the "hidden" state first.
      setTimeout(() => setShown(true), 20);
    });
    return () => cancelAnimationFrame(id);
  }, [location]);

  return (
    <div
      key={key}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        shown ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-4 blur-sm",
      )}
    >
      {children}
    </div>
  );
}
