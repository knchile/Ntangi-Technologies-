import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/whatsapp";

export function FarmmapCta() {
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
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-400">FarmMap</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.5rem]">
          Every farm, block and licence area is different.
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ink-300">
          Tell us your location and size and we&apos;ll send a quote within 24 hours.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={waLink()} target="_blank" rel="noopener noreferrer" variant="gold" size="lg">
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </Button>
          <Button href="/start-project?need=farmmap" variant="outline-light" size="lg">
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
