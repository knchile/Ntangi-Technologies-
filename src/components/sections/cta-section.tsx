import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function CTASection({
  eyebrow = "Let's build it",
  title = "Have a business problem technology can solve?",
  description = "Tell us what you're trying to fix or build. We'll tell you honestly how we'd approach it — and what it would take.",
  primaryLabel = "Start Your Project",
  primaryHref = "/start-project",
  secondaryLabel = "Talk to Us",
  secondaryHref = "/contact",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-ink-800 bg-ink-900 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <Container className="relative text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-400">{eyebrow}</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.5rem]">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ink-300">{description}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={primaryHref} variant="gold" size="lg">
            {primaryLabel} <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href={secondaryHref} variant="outline-light" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
