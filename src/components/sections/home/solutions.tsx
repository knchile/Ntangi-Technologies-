import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { categories, services, serviceHref } from "@/lib/data/services";

export function Solutions() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="What we do"
            title="Six ways we help businesses run better"
            description="Not a menu of tech buzzwords — solutions grouped around the outcomes they actually deliver."
          />
          <Button href="/services" variant="outline" className="shrink-0">
            View all solutions
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.filter((cat) => !cat.featuredOnHome).map((cat, i) => {
            const catServices = services.filter((s) => s.category === cat.name);
            const primary = catServices[0];
            return (
              <Link
                key={cat.name}
                href={primary ? serviceHref(primary) : "/services"}
                className="group relative flex flex-col rounded-xl border border-ink-200 p-6 transition-all hover:-translate-y-0.5 hover:border-green-300 hover:shadow-card"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm font-semibold text-ink-500">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-300 transition-colors group-hover:text-green-600" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">{cat.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{cat.description}</p>
                <ul className="mt-5 space-y-1.5 border-t border-ink-100 pt-4">
                  {catServices.map((s) => (
                    <li key={s.slug} className="text-sm text-ink-500">
                      {s.name}
                    </li>
                  ))}
                </ul>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
