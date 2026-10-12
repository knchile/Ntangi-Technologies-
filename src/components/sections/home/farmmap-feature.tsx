import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FarmMapIllustration } from "@/components/sections/farmmap/farm-map-illustration";
import { farmMapPath, farmMapWhatsApp } from "@/lib/data/farmmap";

const points = [
  "True farm size in hectares, measured on the ground",
  "Printed A3 boundary map and a Google Earth file",
  "Farm Purchase Reports for buyers, from K3,500",
  "K2,000 per farm for cooperatives booking 10 or more",
];

export function FarmMapFeature() {
  return (
    <section id="farmmap" className="scroll-mt-20 border-b border-green-900 bg-green-900 text-white">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold-300">New · FarmMap</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            GPS farm mapping: know exactly what land you own.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-green-100">
            Our field team walks your boundary with a GNSS receiver and hands you the map. For farm owners,
            farm buyers and cooperatives across Zambia.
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
              See FarmMap prices <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={farmMapWhatsApp} target="_blank" rel="noopener noreferrer" variant="outline-light" size="lg">
              <MessageCircle className="h-4 w-4" /> Book on WhatsApp
            </Button>
          </div>
        </div>
        <div className="rounded-2xl bg-green-800/60 p-4 sm:p-6">
          <FarmMapIllustration />
        </div>
      </Container>
    </section>
  );
}
