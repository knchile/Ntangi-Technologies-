import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/sections/cta-section";
import { ProjectCard } from "@/components/sections/work/project-card";
import { buildExamples } from "@/lib/data/build-examples";
import { projects } from "@/lib/data/projects";
import { ArrowRight } from "lucide-react";

const title = "Our Work";
const description = "Case studies and projects from Ntangi Technologies — real work for real businesses across Zambia and Africa.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-ink-100 py-16 sm:py-24">
        <Container>
          <SectionHeader
            eyebrow="Our work"
            title={projects.length > 0 ? "Real projects, real problems solved" : "The work we're building"}
            description={
              projects.length > 0
                ? "A selection of the systems, websites and platforms we've designed and built."
                : "We're building our public case-study library. We only publish verified work with real outcomes — no placeholder screenshots, no invented results. Here's the kind of work currently in motion."
            }
          />
        </Container>
      </section>

      {projects.length > 0 ? (
        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>
      ) : (
        <section className="py-16 sm:py-20">
          <Container>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {buildExamples.slice(0, 6).map((item) => (
                <div key={item.title} className="rounded-lg border border-ink-200 bg-white p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-gold-700">{item.category}</span>
                  <h3 className="mt-2 font-display text-base font-semibold text-ink-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Button href="/start-project">
                Start a Project Like This <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Container>
        </section>
      )}

      <CTASection />
    </>
  );
}
