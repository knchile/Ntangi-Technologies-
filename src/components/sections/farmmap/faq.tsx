import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { farmmapFaqs } from "@/lib/data/farmmap";

export function FarmmapFaq() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <SectionHeader eyebrow="Questions" title="Frequently asked questions" align="center" className="mx-auto" />
        <div className="mt-10 divide-y divide-ink-100 border-y border-ink-100">
          {farmmapFaqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-ink-900">
                {faq.question}
                <span className="shrink-0 text-xl text-ink-400 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
