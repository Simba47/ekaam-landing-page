import { useEffect, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";

/**
 * ScriptPreviewAnimation
 * A self-playing demo that simulates Ekaam writing a short script in real-time:
 *  1. A topic appears in the input (typed character by character)
 *  2. A "thinking" pulse runs
 *  3. A hook types out, then 3 script beats stream in
 *  4. Metric chips count up
 *  5. Loops with the next topic
 *
 * Pure presentation — no backend required.
 */

type Demo = {
  topic: string;
  hook: string;
  beats: string[];
  metrics: { label: string; value: string }[];
};

const DEMOS: Demo[] = [
  {
    topic: "morning routines that actually work",
    hook: "I tried 27 morning routines. Only 3 survived. Here's why.",
    beats: [
      "Open on a messy bedside — phone alarm, 6:42am. Raw, relatable.",
      "Cut to 3 fast B-roll shots: water, journal, 5-min walk. No gym.",
      "End on the line: 'Stop optimizing. Start showing up.'",
    ],
    metrics: [
      { label: "Predicted views", value: "1.2M" },
      { label: "Hook strength", value: "9.4" },
      { label: "Completion", value: "78%" },
    ],
  },
  {
    topic: "Hyderabad street food under ₹100",
    hook: "₹100. 4 stops. The best meal in Hyderabad nobody posts about.",
    beats: [
      "Start mid-bite — sound of crunch, slow-mo, golden hour light.",
      "Map graphic shows route — Charminar → Tolichowki → Mehdipatnam.",
      "Close with the bill in hand: 'Total: ₹94. Worth every rupee.'",
    ],
    metrics: [
      { label: "Predicted views", value: "840K" },
      { label: "Hook strength", value: "9.1" },
      { label: "Completion", value: "72%" },
    ],
  },
  {
    topic: "AI tools every creator needs in 2026",
    hook: "Forget ChatGPT. These 3 tools actually understand your voice.",
    beats: [
      "Hard cut between 3 creator screens — same script, 3 different tones.",
      "Lower-third callouts: 'Trained on your style', 'Predicts views', 'Free'.",
      "End looking at camera: 'Sound like you. Scale like never before.'",
    ],
    metrics: [
      { label: "Predicted views", value: "1.5M" },
      { label: "Hook strength", value: "9.6" },
      { label: "Completion", value: "81%" },
    ],
  },
];

type Phase =
  | { kind: "typing-topic"; chars: number }
  | { kind: "thinking" }
  | { kind: "typing-hook"; chars: number }
  | { kind: "streaming-beats"; beatIndex: number; chars: number }
  | { kind: "metrics" }
  | { kind: "rest" };

export function ScriptPreviewAnimation() {
  const [demoIndex, setDemoIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>({ kind: "typing-topic", chars: 0 });
  const demo = DEMOS[demoIndex];

  // Advance the animation
  useEffect(() => {
    let timer: number | undefined;

    const next = (delay: number, fn: () => void) => {
      timer = window.setTimeout(fn, delay);
    };

    switch (phase.kind) {
      case "typing-topic": {
        if (phase.chars < demo.topic.length) {
          next(45, () => setPhase({ kind: "typing-topic", chars: phase.chars + 1 }));
        } else {
          next(550, () => setPhase({ kind: "thinking" }));
        }
        break;
      }
      case "thinking": {
        next(1100, () => setPhase({ kind: "typing-hook", chars: 0 }));
        break;
      }
      case "typing-hook": {
        if (phase.chars < demo.hook.length) {
          next(28, () => setPhase({ kind: "typing-hook", chars: phase.chars + 1 }));
        } else {
          next(450, () => setPhase({ kind: "streaming-beats", beatIndex: 0, chars: 0 }));
        }
        break;
      }
      case "streaming-beats": {
        const currentBeat = demo.beats[phase.beatIndex];
        if (phase.chars < currentBeat.length) {
          next(14, () =>
            setPhase({
              kind: "streaming-beats",
              beatIndex: phase.beatIndex,
              chars: phase.chars + 1,
            }),
          );
        } else if (phase.beatIndex < demo.beats.length - 1) {
          next(280, () =>
            setPhase({
              kind: "streaming-beats",
              beatIndex: phase.beatIndex + 1,
              chars: 0,
            }),
          );
        } else {
          next(450, () => setPhase({ kind: "metrics" }));
        }
        break;
      }
      case "metrics": {
        next(2800, () => setPhase({ kind: "rest" }));
        break;
      }
      case "rest": {
        next(1400, () => {
          setDemoIndex((i) => (i + 1) % DEMOS.length);
          setPhase({ kind: "typing-topic", chars: 0 });
        });
        break;
      }
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [phase, demo]);

  // Derived display values
  const topicShown = useMemo(() => {
    if (phase.kind === "typing-topic") return demo.topic.slice(0, phase.chars);
    return demo.topic;
  }, [phase, demo]);

  const hookShown = useMemo(() => {
    if (phase.kind === "typing-topic" || phase.kind === "thinking") return "";
    if (phase.kind === "typing-hook") return demo.hook.slice(0, phase.chars);
    return demo.hook;
  }, [phase, demo]);

  const beatsShown = useMemo(() => {
    if (
      phase.kind === "typing-topic" ||
      phase.kind === "thinking" ||
      phase.kind === "typing-hook"
    ) {
      return [] as string[];
    }
    if (phase.kind === "streaming-beats") {
      return demo.beats
        .slice(0, phase.beatIndex + 1)
        .map((b, i) => (i === phase.beatIndex ? b.slice(0, phase.chars) : b));
    }
    return demo.beats;
  }, [phase, demo]);

  const showMetrics = phase.kind === "metrics" || phase.kind === "rest";
  const isThinking = phase.kind === "thinking";
  const isTypingTopic = phase.kind === "typing-topic";

  return (
    <div
      className="mt-14 max-w-2xl mx-auto text-left animate-fade-up"
      style={{ animationDelay: "560ms" }}
    >
      <div className="glass-card rounded-2xl p-5 md:p-6 shadow-brand-glow">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-brand-amber animate-pulse-soft" />
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Live preview · Ekaam writing
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-red-500/70" />
            <span className="size-2 rounded-full bg-yellow-500/70" />
            <span className="size-2 rounded-full bg-green-500/70" />
          </div>
        </div>

        {/* Topic input (display-only) */}
        <div className="h-12 rounded-xl bg-background/60 border border-border px-4 flex items-center text-sm">
          <span className="text-muted-foreground/60 mr-2 font-mono text-xs">
            topic:
          </span>
          <span className="text-foreground">
            {topicShown}
            {isTypingTopic && (
              <span className="inline-block w-[2px] h-4 bg-brand-amber align-middle ml-[1px] animate-pulse" />
            )}
          </span>
        </div>

        {/* Body */}
        <div className="mt-5 min-h-[260px]">
          {isThinking ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-brand-amber font-mono">
                <span className="inline-flex gap-1">
                  <span className="size-1.5 rounded-full bg-brand-orange animate-bounce [animation-delay:0ms]" />
                  <span className="size-1.5 rounded-full bg-brand-amber animate-bounce [animation-delay:120ms]" />
                  <span className="size-1.5 rounded-full bg-brand-gold animate-bounce [animation-delay:240ms]" />
                </span>
                style_dna · matching your voice
              </div>
              <div className="h-4 w-3/4 rounded bg-muted/50 animate-pulse" />
              <div className="h-3 w-full rounded bg-muted/40 animate-pulse" />
              <div className="h-3 w-5/6 rounded bg-muted/40 animate-pulse" />
            </div>
          ) : (
            <div className="space-y-4">
              {/* Hook */}
              {hookShown && (
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-brand-amber font-semibold mb-1">
                    Hook
                  </div>
                  <p className="text-base md:text-lg font-medium leading-snug text-foreground">
                    &ldquo;{hookShown}
                    {phase.kind === "typing-hook" && (
                      <span className="inline-block w-[2px] h-4 bg-brand-amber align-middle ml-[1px] animate-pulse" />
                    )}
                    &rdquo;
                  </p>
                </div>
              )}

              {/* Beats */}
              {beatsShown.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-brand-amber font-semibold mb-2">
                    Script beats
                  </div>
                  <ol className="space-y-2 text-sm text-muted-foreground">
                    {beatsShown.map((b, i) => {
                      const isCurrent =
                        phase.kind === "streaming-beats" &&
                        i === phase.beatIndex &&
                        phase.chars < demo.beats[i].length;
                      return (
                        <li key={`${demoIndex}-${i}`} className="flex gap-3">
                          <span className="text-brand-gold font-mono text-xs pt-[2px]">
                            0{i + 1}
                          </span>
                          <span className="leading-relaxed">
                            {b}
                            {isCurrent && (
                              <span className="inline-block w-[2px] h-3 bg-brand-amber align-middle ml-[1px] animate-pulse" />
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}

              {/* Metrics */}
              {showMetrics && (
                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/60 animate-fade-up">
                  {demo.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-baseline gap-1.5 rounded-full bg-background/60 border border-border px-3 py-1"
                    >
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {m.label}
                      </span>
                      <span className="text-xs font-semibold text-gradient-brand">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
