import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { processSteps } from "@/lib/data/process";

export function Process() {
  return (
    <section className="border-t border-ink-100 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="A clear process, from problem to launch"
          description="No black box. You know what phase you're in and what happens next at every stage."
        />

        <div className="mt-14 grid gap-0 lg:grid-cols-5">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="relative border-t border-ink-200 py-6 pr-6 lg:border-t-0 lg:border-l lg:py-0 lg:pl-6 lg:pt-0 first:lg:border-l-0 first:lg:pl-0"
            >
              <span className="font-display text-3xl font-semibold text-green-200">{step.number}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
