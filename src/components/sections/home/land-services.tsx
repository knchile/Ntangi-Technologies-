import Link from "next/link";
import { ArrowRight, Leaf, Map as MapIcon, MessageCircle, Satellite, ScrollText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { farmMapFromPrice, farmMapPath, farmMapProof, farmMapWhatsApp } from "@/lib/data/farmmap";
import { whatsappLink } from "@/lib/whatsapp";

const services = [
  {
    name: "FarmMap",
    tag: "GPS farm mapping",
    price: `From ${farmMapFromPrice}`,
    detail: "We find your boundary, walk it with a GNSS receiver, place beacons with you and hand over a professional Farm Map.",
    href: farmMapPath,
    whatsapp: farmMapWhatsApp,
    icon: MapIcon,
  },
  {
    name: "Title Assist",
    tag: "Farm Map to title deed",
    price: "Quoted",
    detail: "Council recommendation, Lands application, registered survey and paperwork, handled for you.",
    href: "/services/title-assist",
    whatsapp: whatsappLink("Hello Ntangi Technologies, I'd like help getting a title deed. My land is in: "),
    icon: ScrollText,
  },
  {
    name: "Satellite monitoring",
    tag: "Crops, minerals and licences",
    price: "Quoted",
    detail: "Crop health maps, Satellite Mineral Studies and full maps of mining and exploration licence areas.",
    href: "/services/remote-sensing",
    whatsapp: whatsappLink("Hello Ntangi Technologies, I'd like satellite mapping for my farm or licence area. Location and size: "),
    icon: Satellite,
  },
  {
    name: "Environmental services",
    tag: "Assessments, monitoring, waste & remediation",
    price: "Quoted",
    detail: "ESPB and ESIS reports, water and air quality monitoring, waste management and land rehabilitation for projects and sites.",
    href: "/services/environmental-services",
    whatsapp: whatsappLink("Hello Ntangi Technologies, I need environmental services for a project or site. Type of work and location: "),
    icon: Leaf,
  },
];

export function LandServices() {
  return (
    <section id="land" className="scroll-mt-20 bg-forest-900 text-white">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-base font-semibold text-gold-300">Land, farm &amp; environment</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-balance sm:text-5xl">
              Know your land. Prove it. Protect it.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-green-100">
              Our field team and satellite tools serve farm owners, buyers, cooperatives and mining licence
              holders across Zambia.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-forest-800 p-4 sm:gap-6 sm:p-5 lg:shrink-0">
            {farmMapProof.map((p) => (
              <div key={p.label}>
                <dt className="sr-only">{p.label}</dt>
                <dd className="font-display text-2xl font-bold text-gold-300 sm:text-3xl">{p.value}</dd>
                <dd className="mt-1 max-w-[9rem] text-xs leading-snug text-green-100/80 sm:text-sm">{p.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.name} className="flex flex-col rounded-2xl bg-white p-5 text-ink-900 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-green-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-gold-100 px-2.5 py-1 text-xs font-bold text-gold-800">{s.price}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-forest-950">{s.name}</h3>
                <p className="text-sm font-semibold text-green-700">{s.tag}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{s.detail}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-mist-200 pt-4">
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-1 text-sm font-bold text-green-700 underline-offset-4 hover:underline"
                  >
                    Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={s.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-sm font-bold text-white hover:bg-green-700"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> Quote
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href={farmMapWhatsApp} target="_blank" rel="noopener noreferrer" variant="gold" size="lg">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Get a land quote on WhatsApp
          </Button>
          <p className="text-sm text-green-100/80">
            Groups of 5 or more farms get a discount. 50% deposit books your field date.
          </p>
        </div>
      </Container>
    </section>
  );
}
