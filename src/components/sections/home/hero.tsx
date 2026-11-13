import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EcosystemOrbit } from "./ecosystem-orbit";
import { projects } from "@/lib/data/projects";
import { farmMapPath } from "@/lib/data/farmmap";
import { whatsappLink } from "@/lib/whatsapp";

export function Hero() {
  // Our own platforms are listed in the orbit, not as clients.
  const clients = projects.filter((p) => p.slug !== "ntangiversity").map((p) => p.client);

  return (
    <section className="relative overflow-hidden bg-forest-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-24">
        <div>
          <Link
            href={farmMapPath}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-300/40 bg-gold-300/10 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-gold-100 transition-colors hover:border-gold-300 hover:bg-gold-300/15"
          >
            <span className="rounded-full bg-gold-300 px-2.5 py-0.5 text-xs font-bold text-forest-950">New</span>
            Farm mapping, satellite monitoring and land services
          </Link>

          <h1 className="mt-7 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.25rem]">
            Websites, apps and systems that win you customers.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-green-100/90 sm:text-xl">
            Ntangi Technologies is the Zambian company behind the technology businesses run on. We build
            yours, and we run our own platforms for learning, event ticketing and farm mapping.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/start-project" variant="gold" size="lg">
              Get a free quote
            </Button>
            <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" variant="outline-light" size="lg">
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp us
            </Button>
          </div>
          <p className="mt-4 text-sm text-green-100/70">We reply within one business day, usually much sooner.</p>

          {clients.length > 0 && (
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-sm text-green-100/70">Built for</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
                {clients.map((c) => (
                  <li key={c} className="font-display text-base font-semibold text-white/85">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <EcosystemOrbit />
      </Container>
    </section>
  );
}
