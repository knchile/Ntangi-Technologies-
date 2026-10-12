import { Container } from "@/components/ui/container";
import { processSteps } from "@/lib/data/process";

export function Process() {
  return (
    <section className="border-t border-ink-100 bg-white py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-balance text-forest-950 sm:text-4xl">
            How a project works
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-600">
            You know the price, the plan and the timeline before we build anything, and you see progress at
            every stage.
          </p>
        </div>
        <ol className="relative lg:col-span-8">
          {processSteps.map((step, i) => (
            <li key={step.number} className="relative flex gap-5 pb-8 last:pb-0">
              {i < processSteps.length - 1 && (
                <span aria-hidden="true" className="absolute left-5 top-11 bottom-0 w-px bg-gradient-to-b from-green-300 to-gold-300" />
              )}
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-green-500 bg-white font-display text-sm font-bold text-green-700">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="font-display text-lg font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-1 max-w-xl text-[0.9375rem] leading-relaxed text-ink-600">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
