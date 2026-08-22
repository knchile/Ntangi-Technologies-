import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data/projects";
import { ProjectCard } from "@/components/sections/work/project-card";

export function FeaturedWork() {
  const featured = projects.slice(0, 3);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeader eyebrow="Our work" title="Work we're building" />
          <Button href="/work" variant="outline" className="shrink-0">
            View all work
          </Button>
        </div>

        {featured.length > 0 ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} project={p} featured={i === 0} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-xl border border-dashed border-ink-300 bg-ink-50 px-8 py-14 text-center">
            <p className="font-display text-xl font-semibold text-ink-900">
              We&apos;re currently building — case studies are on their way.
            </p>
            <p className="mx-auto mt-3 max-w-md text-ink-600">
              We&apos;d rather show you real, verified work than fill this page with placeholders.
              In the meantime, tell us what you&apos;re trying to build and we&apos;ll show you exactly
              how we&apos;d approach it.
            </p>
            <Button href="/start-project" className="mt-6">
              Start a Project <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
