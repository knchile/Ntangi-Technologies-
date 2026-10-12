import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data/projects";
import { ProjectCard } from "@/components/sections/work/project-card";

export function FeaturedWork() {
  // Lead with work that has a live site visitors can check for themselves.
  const featured = [...projects].sort((a, b) => Number(Boolean(b.liveUrl)) - Number(Boolean(a.liveUrl))).slice(0, 3);
  if (featured.length === 0) return null;

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-balance text-forest-950 sm:text-4xl">
              Work you can visit today
            </h2>
            <p className="mt-3 text-lg text-ink-600">
              Real projects for Zambian businesses. Open the sites and judge the work yourself.
            </p>
          </div>
          <Button href="/work" variant="outline" className="shrink-0">
            See all our work
          </Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
