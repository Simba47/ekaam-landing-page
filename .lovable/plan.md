
# Ekaam AI — Landing Page

A bold, animated landing page for Ekaam AI built around the orange/amber brand mark. Dark, premium aesthetic with the logo's gradient driving the accent system.

## Brand & Design System
- **Colors**: Deep near-black background (`#0A0A0F`), warm orange-to-amber gradient accent (`#FF6B1A → #FFA628 → #FFC94B`) inspired by the logo, soft cream text for warmth.
- **Typography**: Large, confident display headings (tight tracking) + clean body. Gradient text on key headlines.
- **Logo**: Uploaded mark placed in the top-left nav and used as a hero accent. Saved into `src/assets/`.
- **Feel**: Premium, creator-focused, India-rooted. Glass cards, soft glows, generous spacing.

## Page Structure (single route: `/`)
1. **Sticky Nav** — Logo + "Ekaam AI" wordmark, anchor links (Features, Pricing, FAQ), CTA button.
2. **Hero** — Animated gradient headline "Create More. Sound Like You.", subhead, primary CTA, founding-member trust line. Floating animated logo with slow rotation + glow pulse.
3. **Social Proof Bar** — Trusted by Telugu, Hindi & Tamil creators (subtle marquee).
4. **Problem Section** — Two-column: bold statement left, narrative copy right. Fade-in on scroll.
5. **Solution Intro** — Centered, gradient headline introducing Ekaam.
6. **Features (4 blocks)** — Alternating layout cards with numbered labels:
   - Style DNA (with animated DNA-strand visual)
   - Script Generation (with creator quote pull-out)
   - Performance Prediction (mock metric cards: views, engagement, completion, hook score)
   - Repurposing — Coming Soon badge
7. **Founding Member Section** — Full-width dark band with gradient glow, large "100 Spots. Locked Forever.", animated countdown-style "87 spots remaining" with progress bar, CTA.
8. **Objections / FAQ** — Accordion with 5 questions.
9. **Final CTA** — Full-screen, centered, dark with radial gradient glow. Big headline, CTA, "no credit card" line.
10. **Footer** — Tagline, copyright "Made in India 🇮🇳", small logo.

## Animations
- Scroll-triggered fade-in + slide-up for each section (IntersectionObserver-based hook).
- Hero: gradient text shimmer, logo slow spin + pulsing glow, staggered entrance for headline → subhead → CTA → trust line.
- Social proof: gentle horizontal marquee.
- Style DNA: animated waveform/DNA SVG looping.
- Performance metrics: count-up numbers when scrolled into view.
- Founding members: progress bar fills on view, pulsing "spots remaining".
- Buttons: hover scale + gradient shift, arrow nudge on hover.
- FAQ: smooth accordion expand/collapse.

## Technical Notes
- Single route `src/routes/index.tsx` replacing the placeholder.
- Custom Tailwind utility classes via `src/styles.css` for brand gradient + glow.
- Reusable section components in `src/components/landing/` (Hero, Problem, Solution, Feature, FoundingMember, FAQ, FinalCTA, Footer, Nav).
- `useInView` hook in `src/hooks/` for scroll animations.
- shadcn `accordion` and `button` for FAQ + CTAs.
- Update root route `head()` with Ekaam-specific title, description, and og tags.
