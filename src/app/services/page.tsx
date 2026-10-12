import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { CTASection } from "@/components/sections/cta-section";
import { categories, services, serviceHref } from "@/lib/data/services";
import { cn } from "@/lib/utils";

const title = "Solutions & Services";
const description =
  "Websites, software, mobile apps, business systems, digital transformation, media technology, learning platforms, technology consulting and GPS farm mapping — from Ntangi Technologies.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-ink-100 py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Solutions"
            title="Technology solutions grouped around business outcomes"
            description="We don't sell a checklist of tech terms. Every solution below exists to fix a specific business problem — pick the one closest to yours, or talk to us if you're not sure."
          />
        </Container>
      </section>

      {categories.map((cat, i) => {
        const catServices = services.filter((s) => s.category === cat.name);
        return (
          <section key={cat.name} className={i % 2 === 1 ? "bg-ink-50" : ""}>
            <Container className="py-14 sm:py-16">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <span className="font-display text-sm text-ink-500">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-ink-900">{cat.name}</h2>
                  <p className="mt-3 text-ink-600">{cat.description}</p>
                </div>
                <div
                  className={cn(
                    "gap-4 lg:col-span-8",
                    catServices.length > 1 ? "grid sm:grid-cols-2" : "flex"
                  )}
                >
                  {catServices.map((s) =>
                    catServices.length > 1 ? (
                      <Link
                        key={s.slug}
                        href={serviceHref(s)}
                        className="group flex flex-col justify-between rounded-lg border border-ink-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-green-300 hover:shadow-card"
                      >
                        <div>
                          <div className="flex items-start justify-between">
                            <h3 className="font-display text-base font-semibold text-ink-900">{s.name}</h3>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-300 transition-colors group-hover:text-green-600" />
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.dek}</p>
                        </div>
                      </Link>
                    ) : (
                      <Link
                        key={s.slug}
                        href={serviceHref(s)}
                        className="group flex w-full flex-col justify-between gap-4 rounded-lg border border-ink-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-green-300 hover:shadow-card sm:flex-row sm:items-center"
                      >
                        <div>
                          <h3 className="font-display text-base font-semibold text-ink-900">{s.name}</h3>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600">{s.dek}</p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-green-700 group-hover:text-green-800">
                          Explore <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </Link>
                    )
                  )}
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <CTASection
        title="Not sure which solution fits your business?"
        description="Tell us the problem, not the product. We'll recommend the right solution — even if it means a smaller project than you expected."
        secondaryLabel="Book a Consultation"
      />
    </>
  );
}
