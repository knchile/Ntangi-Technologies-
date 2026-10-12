import type { Metadata } from "next";
import Script from "next/script";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { CTASection } from "@/components/sections/cta-section";
import { FarmMapIllustration } from "@/components/sections/farmmap/farm-map-illustration";
import {
  farmMapExtras,
  farmMapFaqs,
  farmMapOffers,
  farmMapPath,
  farmMapPriceTable,
  farmMapSteps,
  farmMapWhatsApp,
  whatsappLink,
} from "@/lib/data/farmmap";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const title = "FarmMap — GPS Farm Mapping in Zambia";
const description =
  "GPS farm mapping from Ntangi Technologies: the true size of your farm in hectares, a printed boundary map and a Google Earth file. Farm Purchase Reports for buyers and group rates for cooperatives. From K2,000 per farm.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: farmMapPath },
  openGraph: { title: `${title} | ${siteConfig.name}`, description },
  keywords: [
    "farm mapping Zambia",
    "GPS farm survey Zambia",
    "farm boundary map",
    "measure farm hectares",
    "farm purchase check Zambia",
    "cooperative farm mapping",
  ],
};

const signs = [
  "Your papers say one size, but the farm has never been measured",
  "You're about to buy a farm and the boundary is being shown from memory",
  "A bank, lender or outgrower scheme wants your verified hectares",
  "You're not sure where your boundary meets your neighbour's",
];

export default function FarmMappingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "FarmMap GPS farm mapping",
    serviceType: "GPS farm mapping",
    description,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: { "@type": "Country", name: "Zambia" },
    offers: farmMapOffers.map((o) => ({
      "@type": "Offer",
      name: o.name,
      description: o.forWho,
      priceCurrency: "ZMW",
      price: o.priceLabel.replace(/[^0-9]/g, ""),
    })),
  };

  return (
    <>
      <Script
        id="farmmap-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="relative overflow-hidden border-b border-ink-100">
        <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-24">
          <div>
            <Badge variant="gold">FarmMap · GPS farm mapping</Badge>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-balance text-forest-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Know exactly what land you own, or are about to buy.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              We walk your farm boundary with a GNSS receiver and give you the true size in hectares, a
              printed boundary map and a map you can open on your phone. For farm owners, farm buyers and
              cooperatives across Zambia.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-green-50 px-3.5 py-1.5 text-sm font-semibold text-green-800">
                From K3,000 per farm
              </span>
              <span className="rounded-full bg-gold-50 px-3.5 py-1.5 text-sm font-semibold text-gold-800">
                K2,000 per farm for groups of 10+
              </span>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={farmMapWhatsApp} target="_blank" rel="noopener noreferrer" size="lg">
                <MessageCircle className="h-4 w-4" /> Book on WhatsApp
              </Button>
              <Button href="#prices" variant="outline" size="lg">
                See prices
              </Button>
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Or call {siteConfig.contact.phoneDisplay} · Book before the rains, while farm roads are open.
            </p>
          </div>
          <div className="rounded-2xl bg-green-50 p-4 sm:p-6">
            <FarmMapIllustration />
          </div>
        </Container>
      </section>

      <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-ink-900">Sound familiar?</h2>
            <p className="mt-3 text-ink-600">
              Most farms in Zambia have never been properly measured. A GPS map settles it.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {signs.map((s) => (
              <li key={s} className="rounded-lg border border-ink-200 bg-white p-5 text-sm leading-relaxed text-ink-700">
                {s}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="prices" className="scroll-mt-24 border-b border-ink-100 py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Services & prices"
            title="Three ways to get your farm mapped"
            description="All prices are in Kwacha and include field work, map production and printing."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {farmMapOffers.map((o) => (
              <div
                key={o.id}
                className={cn(
                  "flex flex-col rounded-xl border p-6 sm:p-7",
                  o.highlight ? "border-green-600 shadow-card-hover" : "border-ink-200"
                )}
              >
                <h3 className="font-display text-xl font-semibold text-ink-900">{o.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{o.forWho}</p>
                <p className="mt-5">
                  <span className="font-display text-3xl font-semibold text-ink-900">{o.priceLabel}</span>{" "}
                  <span className="text-sm text-ink-500">{o.priceNote}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-ink-100 pt-5">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-ink-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Button
                  href={whatsappLink(o.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={o.highlight ? "primary" : "outline"}
                  className="mt-7 w-full"
                >
                  Book {o.name} <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink-900">Single-farm prices by size</h3>
              <div className="mt-4 overflow-x-auto rounded-lg border border-ink-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-ink-50 text-ink-700">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Farm size</th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">Farm Map</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {farmMapPriceTable.map((r) => (
                      <tr key={r.size}>
                        <td className="px-4 py-3 text-ink-700">{r.size}</td>
                        <td className="font-feature-tabular px-4 py-3 text-right font-semibold text-ink-900">{r.single}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-ink-500">
                The final price is set by the area we measure. Group bookings of 10 or more farms pay K2,000 per
                farm on cooperative plans.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink-900">Extras</h3>
              <ul className="mt-4 divide-y divide-ink-100 rounded-lg border border-ink-200">
                {farmMapExtras.map((e) => (
                  <li key={e.name} className="flex items-start justify-between gap-6 px-4 py-4">
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{e.name}</p>
                      <p className="mt-1 text-sm text-ink-600">{e.note}</p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-ink-900">{e.price}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-ink-500">A 50% deposit confirms your booking; the balance is due on delivery.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
        <Container>
          <SectionHeader eyebrow="How it works" title="From booking to map in four steps" />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {farmMapSteps.map((s, i) => (
              <li key={s.title} className="rounded-lg border border-ink-200 bg-white p-6">
                <span className="font-display text-sm font-semibold text-gold-700">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-base font-semibold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="Questions" title="Before you book" />
          </div>
          <div className="divide-y divide-ink-100 border-y border-ink-100 lg:col-span-8">
            {farmMapFaqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-ink-900">
                  {f.q}
                  <span className="text-xl leading-none text-ink-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Book before the rains"
        title="Get your farm mapped this season"
        description="Send us the farm's location on WhatsApp and we'll confirm your price and a field date."
        primaryLabel="Book on WhatsApp"
        primaryHref={farmMapWhatsApp}
        secondaryLabel={`Call ${siteConfig.contact.phoneDisplay}`}
        secondaryHref={`tel:${siteConfig.contact.phoneE164}`}
      />
    </>
  );
}
