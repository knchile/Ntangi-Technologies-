import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { industries } from "@/lib/data/industries";

export function IndustriesStrip() {
  return (
    <section className="border-t border-ink-100 bg-ink-50 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader eyebrow="Who we work with" title="Built for the way your sector operates" />
          <Link href="/industries" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800">
            View all industries <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries#${ind.slug}`}
              className="group rounded-lg border border-ink-200 bg-white p-5 transition-colors hover:border-green-300"
            >
              <h3 className="font-display text-sm font-semibold text-ink-900 group-hover:text-green-700">{ind.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-500">{ind.summary}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
