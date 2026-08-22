import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections/cta-section";
import { projects, getProjectBySlug } from "@/lib/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.client} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.client} — Case Study | Ntangi Technologies`, description: project.summary },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <section className="border-b border-ink-100 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="green">{project.category}</Badge>
            {project.year && <Badge variant="ink">{project.year}</Badge>}
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            {project.client}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">{project.summary}</p>
          {project.liveUrl && (
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="mt-7"
            >
              Visit live site <ArrowUpRight className="h-4 w-4" />
            </Button>
          )}
        </Container>
      </section>

      <section className="border-b border-ink-100 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">The problem</h2>
            <p className="mt-3 leading-relaxed text-ink-600">{project.problem}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">The solution</h2>
            <p className="mt-3 leading-relaxed text-ink-600">{project.solution}</p>
          </div>
        </Container>
      </section>

      <section className="border-b border-ink-100 bg-ink-50 py-14">
        <Container>
          <h2 className="font-display text-lg font-semibold text-ink-900">Technology used</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <Badge key={t} variant="ink">
                {t}
              </Badge>
            ))}
          </div>
          {project.result && (
            <p className="mt-8 max-w-2xl border-l-2 border-green-600 pl-5 text-lg leading-relaxed text-ink-800">
              {project.result}
            </p>
          )}
        </Container>
      </section>

      <CTASection
        title="Want a result like this for your business?"
        description="Tell us what you're trying to build. We'll walk you through how we'd approach it."
      />
    </>
  );
}
