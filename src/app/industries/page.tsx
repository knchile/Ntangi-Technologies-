import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { CTASection } from "@/components/sections/cta-section";
import { industries } from "@/lib/data/industries";
import { getServiceBySlug } from "@/lib/data/services";

const title = "Industries";
const description =
  "Ntangi Technologies builds digital solutions for retail, hospitality, education, media, finance, NGOs, startups, healthcare and government institutions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/industries" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-ink-100 py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Industries"
            title="Built for the way your sector actually operates"
            description="Every sector has its own operational realities. Here's how we think about the ones we work with most."
          />
        </Container>
      </section>

      <section className="py-4 sm:py-6">
        <Container>
          <div className="divide-y divide-ink-100 border-y border-ink-100">
            {industries.map((ind, i) => (
              <div key={ind.slug} id={ind.slug} className="scroll-mt-24 grid gap-6 py-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <span className="font-display text-sm text-ink-500">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-ink-900">{ind.name}</h2>
                  <p className="mt-3 text-ink-600">{ind.summary}</p>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">What we typically build</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ind.needs.map((n) => (
                      <Badge key={n} variant="green">
                        {n}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {ind.relatedServiceSlugs.map((slug) => {
                      const service = getServiceBySlug(slug);
                      if (!service) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/services/${slug}`}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
                        >
                          {service.name} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Don't see your industry?"
        description="These are the sectors we work with most — not the only ones we work with. If you're solving a real business problem, we want to hear about it."
      />
    </>
  );
}
