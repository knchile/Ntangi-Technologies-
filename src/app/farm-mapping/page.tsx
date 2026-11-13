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
  farmMapFromPrice,
  farmMapOffers,
  farmMapPath,
  farmMapProof,
  farmMapSteps,
  farmMapWhatsApp,
  whatsappLink,
} from "@/lib/data/farmmap";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const title = "FarmMap — GPS Farm Mapping in Zambia";
const description =
  `GPS farm mapping from Ntangi Technologies: your boundary located, walked and beaconed, a professional Farm Map and phone map files. Farm Purchase Reports, cooperative mapping and Title Assist. Farm maps from ${farmMapFromPrice}.`;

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
    "farm beacons Zambia",
    "title deed help Zambia",
  ],
};

const signs = [
  "Your papers say one size, but the farm has never been measured",
  "You're about to buy a farm and the boundary is being shown from memory",
  "A bank, lender or outgrower scheme wants your verified hectares",
  "Your beacons have washed away and a neighbour is farming your land",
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
      ...(o.priceLabel.match(/[0-9]/) ? { price: o.priceLabel.replace(/[^0-9]/g, "") } : {}),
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
            <Badge variant="gold">FarmMap by Ntangi Technologies</Badge>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-balance text-forest-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Know exactly what land you own, or are about to buy.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              We find your boundary from the approved layout plan, walk it with a GNSS receiver, place beacons
              with you and hand you a professional Farm Map, plus files you can open on your phone. For farm
              owners, farm buyers and cooperatives across Zambia.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-green-50 px-3.5 py-1.5 text-sm font-semibold text-green-800">
                Farm maps from {farmMapFromPrice}
              </span>
              <span className="rounded-full bg-gold-50 px-3.5 py-1.5 text-sm font-semibold text-gold-800">
                Group discounts for 5+ farms
              </span>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={farmMapWhatsApp} target="_blank" rel="noopener noreferrer" size="lg">
                <MessageCircle className="h-4 w-4" /> Get a quote on WhatsApp
              </Button>
              <Button href="#services" variant="outline" size="lg">
                See what you get
              </Button>
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Or call {siteConfig.contact.phoneDisplay} · Book now with a deposit to hold a dry-season slot.
            </p>
          </div>
          <div className="rounded-2xl bg-green-50 p-4 sm:p-6">
            <FarmMapIllustration />
          </div>
        </Container>
      </section>

      <section aria-label="FarmMap in numbers" className="border-b border-ink-100 bg-forest-950 text-white">
        <Container className="py-10 sm:py-12">
          <p className="text-sm font-semibold text-gold-300">Jubilee Multi-Purpose Co-operative Society, Mkushi · Oct–Nov 2026</p>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3">
            {farmMapProof.map((p) => (
              <div key={p.label}>
                <dt className="sr-only">{p.label}</dt>
                <dd>
                  <span className="block font-display text-4xl font-bold tracking-[-0.02em] sm:text-5xl">{p.value}</span>
                  <span className="mt-1 block text-sm text-green-100/85">{p.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-ink-900">Sound familiar?</h2>
            <p className="mt-3 text-ink-600">
              Many farms have never been properly measured. A GPS map settles it.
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

      <section id="services" className="scroll-mt-24 border-b border-ink-100 py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Services"
            title="Three ways to get your farm mapped"
            description="Every job is quoted on WhatsApp, usually the same day. Transport to the site is covered by the client."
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
                  Get a quote <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="font-display text-lg font-semibold text-ink-900">After your Farm Map</h3>
            <ul className="mt-4 grid gap-4 md:grid-cols-3">
              {farmMapExtras.map((e) => (
                <li key={e.name} className="rounded-lg border border-ink-200 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-semibold text-ink-900">{e.name}</p>
                    <span className="shrink-0 text-sm font-semibold text-ink-500">{e.price}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{e.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-500">
              A 50% deposit confirms your booking; the balance is due before your Farm Map is handed over.
            </p>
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
        eyebrow="Book your dry-season slot"
        title="Get your farm on our field calendar"
        description="Send us the farm's location and size on WhatsApp. We'll quote you the same day and hold your date with a 50% deposit."
        primaryLabel="Get a quote on WhatsApp"
        primaryHref={farmMapWhatsApp}
        secondaryLabel={`Call ${siteConfig.contact.phoneDisplay}`}
        secondaryHref={`tel:${siteConfig.contact.phoneE164}`}
      />
    </>
  );
}
