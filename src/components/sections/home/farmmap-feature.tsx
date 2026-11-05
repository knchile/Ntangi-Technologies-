import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FarmMapIllustration } from "@/components/sections/farmmap/farm-map-illustration";
import { farmMapPath, farmMapWhatsApp } from "@/lib/data/farmmap";

const points = [
  "GPS boundary mapping and professional farm plans",
  "Group mapping for cooperatives and farming blocks",
  "Satellite crop health monitoring through the season",
  "Mineral exploration remote sensing for licence holders",
];

export function FarmMapFeature() {
  return (
    <section id="farmmap" className="scroll-mt-20 bg-forest-900 text-white">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="text-base font-semibold text-gold-300">FarmMap by Ntangi</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-balance sm:text-5xl">
            Know your land, from the ground and from space.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-green-100">
            30+ farms and 1,300+ hectares already mapped in Mkushi. GPS field mapping plus satellite remote
            sensing for farm owners, cooperatives and mining licence holders across Zambia.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-[0.9375rem] text-green-50">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={farmMapPath} variant="gold" size="lg">
              See FarmMap services <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={farmMapWhatsApp} target="_blank" rel="noopener noreferrer" variant="outline-light" size="lg">
              <MessageCircle className="h-4 w-4" /> Get a quote on WhatsApp
            </Button>
          </div>
        </div>
        <div className="rounded-2xl bg-forest-800 p-4 sm:p-6">
          <FarmMapIllustration />
        </div>
      </Container>
    </section>
  );
}
