import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections/cta-section";
import { services, getServiceBySlug, serviceHref } from "@/lib/data/services";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";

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
      <section className="relative overflow-hidden bg-forest-950 text-white">
        <Image
          src="/brand/ntangi-icon-square.png"
          alt=""
          width={520}
          height={520}
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 hidden h-[30rem] w-[30rem] -translate-y-1/2 opacity-[0.1] lg:block"
        />
        <Container className="relative py-14 sm:py-20">
          <Link href="/services" className="text-sm font-semibold text-green-200 hover:text-white">
            Services / {service.category}
          </Link>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance sm:text-6xl">
            {service.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-green-100/85 sm:text-xl">{service.dek}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/start-project" variant="gold" size="lg">
              Get a free quote
            </Button>
            <Button
              href={whatsappLink(`Hello Ntangi Technologies, I'm interested in ${service.name}. `)}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline-light"
              size="lg"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Ask on WhatsApp
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-mist-50 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest-950">Sound familiar?</h2>
            <p className="mt-3 text-ink-600">Common signs this is the right solution for your business.</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {service.problems.map((p) => (
              <li key={p} className="rounded-xl border border-mist-200 bg-white p-5 text-[0.9375rem] leading-relaxed text-ink-700">
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-ink-100 py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest-950">What you get</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((d) => (
              <div key={d.title} className="rounded-xl border border-ink-200 p-6">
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

      <section className="border-y border-mist-200 bg-mist-50 py-12">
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
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest-950">Related services</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={serviceHref(r)}
                  className="group flex items-center justify-between rounded-lg border border-ink-200 p-5 transition-colors hover:border-green-300"
                >
                  <div>
                    <p className="text-sm font-semibold text-gold-700">{r.category}</p>
                    <h3 className="mt-1 font-display text-base font-semibold text-ink-900">{r.name}</h3>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink-300 transition-colors group-hover:text-green-600" />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection title={`Get a quote for ${service.name.toLowerCase()}`} />
    </>
  );
}
