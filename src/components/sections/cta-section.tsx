import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";

export function CTASection({
  eyebrow,
  title = "Tell us what you need. We'll show you how we'd build it.",
  description = "Send us a few details and get a written quote with the price and timeline. No obligation.",
  primaryLabel = "Get a free quote",
  primaryHref = "/start-project",
  secondaryLabel = "WhatsApp us",
  secondaryHref,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const secondary = secondaryHref ?? whatsappLink();
  const secondaryIsExternal = /^https?:/.test(secondary);
  const primaryIsExternal = /^https?:/.test(primaryHref);

  return (
    <section className="relative overflow-hidden bg-forest-950 py-20 sm:py-28">
      <Image
        src="/brand/ntangi-icon-square.png"
        alt=""
        width={520}
        height={520}
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 opacity-[0.08] sm:h-[34rem] sm:w-[34rem]"
      />
      <Container className="relative">
        <div className="max-w-2xl">
          {eyebrow && <p className="text-base font-semibold text-gold-300">{eyebrow}</p>}
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-balance text-white sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-green-100/80">{description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              href={primaryHref}
              variant="gold"
              size="lg"
              {...(primaryIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {primaryLabel}
            </Button>
            <Button
              href={secondary}
              variant="outline-light"
              size="lg"
              {...(secondaryIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {secondaryIsExternal && <MessageCircle className="h-5 w-5" aria-hidden="true" />}
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
