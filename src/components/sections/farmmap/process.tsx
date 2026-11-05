import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { farmmapProcess } from "@/lib/data/farmmap";

export function FarmmapProcess() {
  return (
    <section className="border-t border-ink-100 bg-ink-50 py-20 sm:py-28">
      <Container>
        <SectionHeader eyebrow="How it works" title="From contact to maps in hand" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {farmmapProcess.map((step) => (
            <div key={step.number}>
              <span className="font-display text-2xl font-semibold text-green-500">{step.number}</span>
              <h3 className="mt-3 font-display text-base font-semibold text-ink-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
