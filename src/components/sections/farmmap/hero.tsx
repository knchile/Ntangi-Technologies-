import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/whatsapp";
import { FarmmapHeroVisual } from "./hero-visual";

export function FarmmapHero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-100">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-green-700">
            FarmMap by Ntangi Technologies
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
            See your farm, field or licence area clearly.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            GPS boundary mapping, satellite crop health monitoring, mineral exploration remote sensing and
            title assistance — for farmers, cooperatives and mining licence holders across Zambia.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600">
            Every farm, block and licence area is different. Tell us your location and size and we&apos;ll
            send a quote within 24 hours.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={waLink()} target="_blank" rel="noopener noreferrer" size="lg">
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </Button>
            <Button href="/start-project?need=farmmap" variant="outline" size="lg">
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-100 pt-6">
            {["Boundary Mapping", "Crop Health Monitoring", "Mineral Exploration", "Title Assist"].map((c) => (
              <span key={c} className="text-sm font-medium text-ink-500">
                {c}
              </span>
            ))}
          </div>
        </div>

        <FarmmapHeroVisual />
      </Container>
    </section>
  );
}
