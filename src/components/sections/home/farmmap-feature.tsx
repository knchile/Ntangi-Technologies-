import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { FarmMapIllustration } from "@/components/sections/farmmap/farm-map-illustration";
import { farmMapFromPrice, farmMapPath, farmMapWhatsApp } from "@/lib/data/farmmap";

const points = [
  `Boundary located, walked and beaconed: farm maps from ${farmMapFromPrice}`,
  "59 farms and 2,200 ha mapped for one Mkushi cooperative",
  "Group discounts when 5 or more farms book together",
  "Title Assist and satellite crop monitoring after your map",
];

export function FarmMapFeature() {
  return (
    <section id="farmmap" className="scroll-mt-20 bg-forest-900 text-white">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="text-base font-semibold text-gold-300">FarmMap by Ntangi Technologies</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-balance sm:text-5xl">
            GPS farm mapping: know exactly what land you own.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-green-100">
            Our field team finds your boundary, walks it with a GNSS receiver, places beacons with you and
            hands you a professional Farm Map. For farm owners, farm buyers and cooperatives across Zambia.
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
              See what you get <ArrowRight className="h-4 w-4" />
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
