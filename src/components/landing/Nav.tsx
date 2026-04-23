import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/ekaam-logo.png";
import { cn } from "@/lib/utils";

const NAV_OFFSET = 72; // sticky header height + breathing room
const SECTION_IDS = ["features", "founding", "faq"] as const;
type SectionId = (typeof SECTION_IDS)[number];

// Global event so the progress bar can animate in sync with smooth scroll
export const SCROLL_NAV_EVENT = "ekaam:scroll-nav";

function smoothScrollTo(id: string) {
  const targetTop =
    id === "top"
      ? 0
      : (() => {
          const el = document.getElementById(id);
          if (!el) return null;
          return el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
        })();

  if (targetTop === null) return;

  const distance = Math.abs(targetTop - window.scrollY);
  const duration = Math.min(1400, Math.max(450, distance * 0.6));

  window.dispatchEvent(
    new CustomEvent(SCROLL_NAV_EVENT, { detail: { duration } }),
  );

  window.scrollTo({ top: targetTop, behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
}

function NavLink({
  id,
  active,
  children,
}: {
  id: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        smoothScrollTo(id);
      }}
      className={cn(
        "relative transition-colors py-1",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
      <span
        className={cn(
          "pointer-events-none absolute left-0 right-0 -bottom-0.5 h-px origin-left bg-gradient-brand transition-transform duration-300",
          active ? "scale-x-100" : "scale-x-0",
        )}
      />
    </a>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry closest to the top that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActive(visible[0].target.id as SectionId);
        } else {
          // None intersecting — figure out if we are above first or below last
          const firstTop = sections[0].getBoundingClientRect().top;
          if (firstTop > window.innerHeight * 0.4) {
            setActive(null);
          }
        }
      },
      {
        // Trigger when section crosses just below the nav
        rootMargin: `-${NAV_OFFSET + 20}px 0px -55% 0px`,
        threshold: 0,
      },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border/60"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollTo("top");
          }}
          className="flex items-center gap-2.5 group"
        >
          <img
            src={logo}
            alt="Ekaam AI"
            className="h-8 w-8 transition-transform duration-500 group-hover:rotate-12"
          />
          <span className="text-base font-semibold tracking-tight">
            Ekaam <span className="text-gradient-brand">AI</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <NavLink id="features" active={active === "features"}>
            Features
          </NavLink>
          <NavLink id="founding" active={active === "founding"}>
            Pricing
          </NavLink>
          <NavLink id="faq" active={active === "faq"}>
            FAQ
          </NavLink>
        </nav>
        <Button
          asChild
          className="bg-gradient-brand text-primary-foreground hover:opacity-90 transition-all hover:scale-[1.03] shadow-brand-glow"
        >
          <a
            href="#cta"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("cta");
            }}
          >
            Get Started
          </a>
        </Button>
      </div>
    </header>
  );
}
