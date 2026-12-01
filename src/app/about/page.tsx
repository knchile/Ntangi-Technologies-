import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { CTASection } from "@/components/sections/cta-section";
import { processSteps } from "@/lib/data/process";
import { family } from "@/lib/data/family";
import { siteConfig } from "@/lib/site-config";

const title = "About Us";
const description =
  "Ntangi Technologies is a Lusaka-based company providing environmental services, GPS land mapping, satellite remote sensing and digital systems, and running Ntangiversity, ZedTix and FarmMap.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

const beliefs = [
  {
    title: "Technology should solve a real problem",
    description: "We don't start with a platform or a trend. We start with what's actually slowing your business down.",
  },
  {
    title: "Simple beats impressive",
    description: "A system your team actually uses beats a sophisticated one that gets abandoned in month two.",
  },
  {
    title: "Africa isn't an afterthought",
    description: "Connectivity, devices, payments and how people actually work here shape how we design and build — not as a compromise, but as the starting point.",
  },
  {
    title: "Delivery matters as much as design",
    description: "A beautiful interface that's never finished, or that breaks after launch, isn't a solution. We build things that ship and stay working.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-forest-950 text-white">
        <Container className="py-14 sm:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl">
            Environmental, geospatial and digital solutions for Zambia
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-green-100/85 sm:text-xl">
            Ntangi Technologies is a Lusaka-based company that combines environmental science, field data
            collection and technology. We help mines, farms, developers and businesses meet their environmental
            obligations, understand their land and run better operations, and we run our own platforms:
            Ntangiversity for online learning, ZedTix for event ticketing and FarmMap for GPS farm mapping.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-green-100/85 sm:text-xl">
            Running our own products every day keeps us honest about what it takes to make technology work for
            real customers in Zambia: mobile money, patchy data, busy phones and people who need answers fast.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest-950 sm:text-4xl">The Ntangi family</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-600">
            Ntangi Technologies is the parent company. Each part of the family serves a different need.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {family.map((f) => {
              const inner = (
                <>
                  <p className="text-sm font-semibold text-gold-700">{f.role}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink-900">{f.name}</h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-600">{f.description}</p>
                  <span className="mt-5 text-sm font-bold text-green-700">{f.linkLabel}</span>
                </>
              );
              const cls = "flex flex-col rounded-2xl border border-ink-200 p-6 transition-colors hover:border-green-400";
              return f.external ? (
                <a key={f.id} href={f.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link key={f.id} href={f.href} className={cls}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink-200 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Leadership" title="Kusanta Ntangi Chilebe, Founder & CEO" />
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              Kusanta is an environmental scientist with field experience in the mining and public health
              sectors. He holds a Bachelor of Environmental Studies from Mulungushi University and leads our
              environmental, geospatial and digital work.
            </p>
          </div>
          <div className="grid gap-6 lg:col-span-7">
            <div className="rounded-lg border border-ink-200 p-6">
              <h3 className="font-display text-base font-semibold text-ink-900">Environmental experience</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-600">
                <li><span className="font-semibold text-ink-900">Environmental Officer, United Gypsum Mine:</span> environmental inspections, air quality monitoring, and disposal of used oils and hydrocarbons.</li>
                <li><span className="font-semibold text-ink-900">Environmental Consultant, Virgo Environmental Consultancy:</span> environmental compliance and assessment projects.</li>
                <li><span className="font-semibold text-ink-900">AIRS Zambia:</span> field coordination of indoor residual spraying operations, and monitoring and evaluation.</li>
                <li><span className="font-semibold text-ink-900">Ntangi FarmMap:</span> GPS mapping of more than 60 farms for a cooperative in Mkushi.</li>
              </ul>
            </div>
            <div className="rounded-lg border border-ink-200 p-6">
              <h3 className="font-display text-base font-semibold text-ink-900">Company details</h3>
              <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
                <dt className="font-semibold text-ink-900">Business registration</dt>
                <dd className="text-ink-600">No. {siteConfig.registration.businessNumber} ({siteConfig.registration.registeredBy}, {siteConfig.registration.registeredOn})</dd>
                <dt className="font-semibold text-ink-900">Address</dt>
                <dd className="text-ink-600">{siteConfig.contact.address}</dd>
                <dt className="font-semibold text-ink-900">Contact</dt>
                <dd className="text-ink-600">{siteConfig.contact.phoneDisplay} · {siteConfig.contact.email}</dd>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-mist-50 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="What we believe" title="How we think about the work" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {beliefs.map((b) => (
              <div key={b.title} className="rounded-lg border border-ink-200 bg-white p-6">
                <h3 className="font-display text-base font-semibold text-ink-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{b.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader eyebrow="How we work" title="A process built for clarity, not surprises" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div key={step.number}>
                <span className="font-display text-2xl font-semibold text-green-500">{step.number}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Work with us"
        title="Let's talk about what you're trying to build"
        description="Whether it's a website, a system, or something in between — tell us where you're stuck and we'll tell you honestly how we'd help."
      />
    </>
  );
}
