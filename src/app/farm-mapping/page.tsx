import type { Metadata } from "next";
import Script from "next/script";
import { ArrowRight, Check, Info, MapPin, MessageCircle, Satellite } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";
import { CTASection } from "@/components/sections/cta-section";
import { FarmMapIllustration } from "@/components/sections/farmmap/farm-map-illustration";
import {
  farmMapCoverage,
  farmMapFaqs,
  farmMapOffers,
  farmMapPath,
  farmMapProof,
  farmMapSteps,
  farmMapWhatsApp,
  quoteLine,
  titleAssist,
  whatsappLink,
} from "@/lib/data/farmmap";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const title = "FarmMap — GPS Farm Mapping & Satellite Remote Sensing in Zambia";
const description =
  "GPS farm boundary mapping, group mapping for cooperatives, satellite crop health monitoring and mineral exploration remote sensing across Zambia. 30+ farms and 1,300+ hectares mapped in Mkushi. Get a quote on WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: farmMapPath },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: `${siteConfig.url}${farmMapPath}`,
    type: "website",
  },
  keywords: [
    "GPS farm mapping Zambia",
    "farm boundary mapping Mkushi",
    "farm mapping Mpika",
    "cooperative farm mapping Zambia",
    "crop health satellite monitoring Zambia",
    "NDVI crop monitoring Zambia",
    "remote sensing mineral exploration Zambia",
    "mining licence mapping Zambia",
  ],
};

const signs = [
  "Your beacons have washed away and nobody is sure where the boundary is",
  "You're about to buy a farm and the boundary is being shown from memory",
  "Part of your field is doing badly and you can't tell why from the ground",
  "You hold a mining licence and don't know where to start sampling",
];

const satelliteBlocks = [
  {
    title: "Crop health from space",
    body: "Every few days, satellites photograph your fields in light the eye can't see. Healthy crops reflect it differently from stressed ones, so a crop health map shows weak, waterlogged or patchy areas weeks before they are obvious on the ground.",
  },
  {
    title: "Minerals: knowing where to look",
    body: "The same images, with elevation data, reveal altered rocks, rock types and the faults that often control where minerals collect. We turn them into ranked targets so your field team samples the most promising ground first.",
  },
];

export default function FarmMappingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "FarmMap GPS mapping and remote sensing",
    serviceType: "GPS farm mapping and satellite remote sensing",
    description,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: siteConfig.contact.phoneE164,
      email: siteConfig.contact.email,
      address: { "@type": "PostalAddress", addressLocality: "Lusaka", addressCountry: "ZM" },
    },
    areaServed: { "@type": "Country", name: "Zambia" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "FarmMap services",
      itemListElement: farmMapOffers.map((o) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: o.name, description: o.forWho },
      })),
    },
  };

  return (
    <>
      <Script
        id="farmmap-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-100">
        <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-24">
          <div>
            <Badge variant="gold">FarmMap by Ntangi Technologies</Badge>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-balance text-forest-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Know your land, from the ground and from space.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              GPS boundary mapping on the ground, plus satellite remote sensing for crop health and
              mineral exploration. For farm owners, cooperatives and mining licence holders across Zambia.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-green-50 px-3.5 py-1.5 text-sm font-semibold text-green-800">
                30+ farms mapped in Mkushi
              </span>
              <span className="rounded-full bg-gold-50 px-3.5 py-1.5 text-sm font-semibold text-gold-800">
                Now booking Mpika and beyond
              </span>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={farmMapWhatsApp} target="_blank" rel="noopener noreferrer" size="lg">
                <MessageCircle className="h-4 w-4" /> Get a quote on WhatsApp
              </Button>
              <Button href="#services" variant="outline" size="lg">
                See our services
              </Button>
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Or call {siteConfig.contact.phoneDisplay} · We reply within 24 hours.
            </p>
          </div>
          <div className="rounded-2xl bg-green-50 p-4 sm:p-6">
            <FarmMapIllustration />
          </div>
        </Container>
      </section>

      {/* Proof */}
      <section className="border-b border-ink-100 bg-forest-900 py-12 text-white sm:py-14">
        <Container>
          <p className="text-sm font-semibold text-gold-300">Proven in the field</p>
          <p className="mt-2 max-w-3xl font-display text-xl font-semibold text-balance sm:text-2xl">
            30+ farms and 1,300+ hectares mapped for the Jubilee Multi-Purpose Cooperative Society in
            Masansa, Mkushi District.
          </p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {farmMapProof.map((p) => (
              <div key={p.label} className="rounded-lg border border-white/15 bg-white/5 p-5">
                <dt className="text-sm text-green-100">{p.label}</dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white">{p.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Problems */}
      <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-ink-900">Sound familiar?</h2>
            <p className="mt-3 text-ink-600">Most land in Zambia has never been properly measured or monitored. We fix that.</p>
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

      {/* Services */}
      <section id="services" className="scroll-mt-24 border-b border-ink-100 py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Our services"
            title="Four ways FarmMap helps you"
            description={quoteLine}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {farmMapOffers.map((o) => (
              <div
                key={o.id}
                className={cn(
                  "flex flex-col rounded-xl border p-6 sm:p-7",
                  o.highlight ? "border-green-600 shadow-card-hover" : "border-ink-200"
                )}
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-gold-700">
                  {o.id === "crop-health" || o.id === "minerals" ? (
                    <Satellite className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  )}
                  {o.tag}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink-900">{o.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{o.forWho}</p>
                <ul className="mt-5 flex-1 space-y-3 border-t border-ink-100 pt-5">
                  {o.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-ink-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      {p}
                    </li>
                  ))}
                </ul>
                {o.note && (
                  <p className="mt-5 flex gap-2.5 rounded-lg bg-gold-50 p-4 text-sm leading-relaxed text-gold-900">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {o.note}
                  </p>
                )}
                <Button
                  href={whatsappLink(o.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={o.highlight ? "primary" : "outline"}
                  className="mt-7 w-full"
                >
                  Request a quote <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-ink-200 bg-ink-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="max-w-2xl">
              <h3 className="font-display text-lg font-semibold text-ink-900">{titleAssist.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{titleAssist.description}</p>
            </div>
            <Button
              href={whatsappLink(titleAssist.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="shrink-0"
            >
              Ask about Title Assist
            </Button>
          </div>
        </Container>
      </section>

      {/* Satellite explainer */}
      <section className="border-b border-ink-100 bg-mist-50 py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Satellite remote sensing"
            title="What satellites can show you"
            description="We use free, frequent satellite imagery and process it for your exact boundary, so you get answers without paying for a drone or a plane."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {satelliteBlocks.map((b) => (
              <div key={b.title} className="rounded-xl border border-mist-200 bg-white p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-ink-900">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{b.body}</p>
              </div>
            ))}
          </div>
          {/* Sample images: replace these placeholders with real outputs (farm plan, NDVI map, mineral target map). */}
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {["Sample farm plan", "Sample crop health map", "Sample mineral target map"].map((label) => (
              <div
                key={label}
                className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-mist-200 bg-white text-sm font-medium text-ink-400"
              >
                {label} — coming soon
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Cooperatives + coverage */}
      <section className="border-b border-ink-100 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Cooperatives & farming blocks"
              title="Map the whole block in one trip"
            />
            <p className="mt-4 text-ink-600">
              We map every member farm at once, with group rates for cooperatives that book together. Each
              member gets their own farm plan, and the cooperative gets a register of every farm and hectare.
              Speak to us through your chairperson or committee.
            </p>
            <Button
              href={whatsappLink(farmMapOffers[1].whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6"
            >
              <MessageCircle className="h-4 w-4" /> Book group mapping
            </Button>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-ink-900">Where we work</h3>
            <p className="mt-2 text-ink-600">We are based in Lusaka and work across Zambia.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {farmMapCoverage.map((c) => (
                <li key={c} className="rounded-full border border-ink-200 px-3.5 py-1.5 text-sm font-medium text-ink-700">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Steps */}
      <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
        <Container>
          <SectionHeader eyebrow="How it works" title="From first message to finished maps" />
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

      {/* FAQ */}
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
        eyebrow="Get a quote in 24 hours"
        title="Tell us where your land is"
        description="Send your location and the size of your farm, block or licence area on WhatsApp, and we'll send you a quote."
        primaryLabel="Get a quote on WhatsApp"
        primaryHref={farmMapWhatsApp}
        secondaryLabel={`Call ${siteConfig.contact.phoneDisplay}`}
        secondaryHref={`tel:${siteConfig.contact.phoneE164}`}
      />

    </>
  );
}
