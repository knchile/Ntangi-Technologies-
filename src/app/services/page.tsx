import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CTASection } from "@/components/sections/cta-section";
import { categories, services, serviceHref } from "@/lib/data/services";
import { cn } from "@/lib/utils";

const title = "Solutions & Services";
const description =
  "Websites, software, mobile apps, business systems, digital transformation, media technology, learning platforms, technology consulting, GPS farm mapping, Title Assist, satellite remote sensing, environmental assessments, water and air quality monitoring, waste management and remediation — from Ntangi Technologies.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-forest-950 text-white">
        <Container className="py-14 sm:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl">
            Everything your business needs to work online
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-green-100/85 sm:text-xl">
            Pick the problem closest to yours. Not sure? Tell us what&apos;s slowing you down and we&apos;ll
            recommend the right fix, even if it&apos;s a smaller job than you expected.
          </p>
        </Container>
      </section>

      {categories.map((cat, i) => {
        const catServices = services.filter((s) => s.category === cat.name);
        return (
          <section key={cat.name} className={i % 2 === 1 ? "bg-mist-50" : ""}>
            <Container className="py-14 sm:py-16">
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <h2 className="font-display text-2xl font-bold tracking-[-0.01em] text-forest-950">{cat.name}</h2>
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
      />
    </>
  );
}
