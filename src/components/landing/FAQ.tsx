import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "Will it actually sound like me or will it still feel generic?",
    a: "The first time you use it, it might not be perfect — your Style DNA gets sharper with every script you generate and every video you post. By script 5, most creators can't tell the difference. By script 20, they stop checking.",
  },
  {
    q: "What languages does it support?",
    a: "English, Hindi, Telugu, and Hinglish/Tenglish code-switching natively. Tamil and Kannada coming soon.",
  },
  {
    q: "What if I don't have 100 videos?",
    a: "Ekaam works with as few as 10. The more content you have, the sharper your DNA — but you can start building from day one.",
  },
  {
    q: "How is this different from other AI tools?",
    a: "Other tools don't know you. They write for everyone, which means they write for no one. Ekaam is trained on your content, your audience, and your creative patterns. The output is incomparable.",
  },
  {
    q: "Is my content safe?",
    a: "Your videos and Style DNA are private to your account. We never use one creator's data to train another creator's model without explicit consent.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-28 md:py-36">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-brand-amber mb-6 text-center">
            You're Probably Thinking
          </p>
          <h2 className="display-font text-4xl md:text-6xl leading-[1.02] text-center mb-14">
            Questions, <span className="text-gradient-brand">answered.</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass-card rounded-2xl px-6 border-0"
              >
                <AccordionTrigger className="text-left text-base md:text-lg font-medium hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
