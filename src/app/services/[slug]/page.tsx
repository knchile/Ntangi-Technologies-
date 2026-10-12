import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections/cta-section";
import { services, getServiceBySlug, serviceHref } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return services.filter((s) => !s.href).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.headline,
    description: service.dek,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.headline, description: service.dek },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  if (service.href) redirect(service.href);

  const related = service.relatedSlugs
    .map((s) => services.find((svc) => svc.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.headline,
    description: service.dek,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: "Africa",
    serviceType: service.name,
  };

  return (
    <>
      <Script
        id={`service-schema-${service.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <section className="border-b border-ink-100 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <Badge variant="green">{service.category}</Badge>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-balance text-ink-900 sm:text-5xl">
            {service.headline}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">{service.dek}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/start-project" size="lg">
              Start a Project <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Talk to Us
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-ink-900">Sound familiar?</h2>
            <p className="mt-3 text-ink-600">Common signs this is the right solution for your business.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {service.problems.map((p) => (
              <li key={p} className="rounded-lg border border-ink-200 bg-white p-5 text-sm leading-relaxed text-ink-700">
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-ink-100 py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl font-semibold text-ink-900">What you get</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((d) => (
              <div key={d.title} className="rounded-lg border border-ink-200 p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-700">
                  <Check className="h-4.5 w-4.5" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{d.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-ink-100 bg-ink-50 py-14">
        <Container className="flex flex-wrap items-center gap-4">
          <h2 className="font-display text-lg font-semibold text-ink-900">Good for:</h2>
          {service.goodFor.map((g) => (
            <Badge key={g} variant="ink">
              {g}
            </Badge>
          ))}
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container>
            <h2 className="font-display text-2xl font-semibold text-ink-900">Related solutions</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={serviceHref(r)}
                  className="group flex items-center justify-between rounded-lg border border-ink-200 p-5 transition-colors hover:border-green-300"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">{r.category}</p>
                    <h3 className="mt-1 font-display text-base font-semibold text-ink-900">{r.name}</h3>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink-300 transition-colors group-hover:text-green-600" />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection />
    </>
  );
}
