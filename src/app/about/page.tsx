import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { CTASection } from "@/components/sections/cta-section";
import { processSteps } from "@/lib/data/process";

const title = "About Us";
const description =
  "Ntangi Technologies is a Zambian technology company designing and building digital products and systems for businesses, organisations and institutions across Africa.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

const beliefs = [
  {
    title: "Technology should solve a real problem",
    description: "We don't start with a platform or a trend. We start with what's actually slowing your business down.",
  },
  {
    title: "Simple beats impressive",
    description: "A system your team actually uses beats a sophisticated one that gets abandoned in month two.",
  },
  {
    title: "Africa isn't an afterthought",
    description: "Connectivity, devices, payments and how people actually work here shape how we design and build — not as a compromise, but as the starting point.",
  },
  {
    title: "Delivery matters as much as design",
    description: "A beautiful interface that's never finished, or that breaks after launch, isn't a solution. We build things that ship and stay working.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink-100 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-green-700">About Ntangi Technologies</p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance text-ink-900 sm:text-5xl">
            We build the technology behind better-run businesses.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-600">
            Ntangi Technologies is a Zambian technology company that designs and builds websites, software,
            mobile apps and digital systems for businesses, organisations and institutions across Africa.
            We work across the full range of what a modern organisation needs digitally — from a company
            website to the management system that runs its operations behind the scenes.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            We&apos;re not a web design shop that also does &quot;a bit of software.&quot; Technology is the
            whole business — which means when you bring us a problem, we can solve it whether the answer is
            a website, an app, a management system, or all three working together.
          </p>
        </Container>
      </section>

      <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="What we believe" title="How we think about the work" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {beliefs.map((b) => (
              <div key={b.title} className="rounded-lg border border-ink-200 bg-white p-6">
                <h3 className="font-display text-base font-semibold text-ink-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{b.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader eyebrow="How we work" title="A process built for clarity, not surprises" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <div key={step.number}>
                <span className="font-display text-2xl font-semibold text-green-500">{step.number}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Work with us"
        title="Let's talk about what you're trying to build"
        description="Whether it's a website, a system, or something in between — tell us where you're stuck and we'll tell you honestly how we'd help."
      />
    </>
  );
}
