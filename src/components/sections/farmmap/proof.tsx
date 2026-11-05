import { Container } from "@/components/ui/container";
import { PlaceholderImage } from "./placeholder-image";

export function FarmmapProof() {
  return (
    <section className="border-b border-ink-100 bg-ink-50 py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">Proven in the field</p>
          <p className="mt-4 font-display text-2xl font-semibold leading-snug text-ink-900 sm:text-3xl">
            30+ farms and 1,300+ hectares mapped for the Jubilee Multi-Purpose Cooperative Society in
            Masansa, Mkushi District.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-semibold text-ink-900">
                Group mapping for cooperatives and farming blocks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                We map whole blocks at once — one visit, consistent survey-grade data across every member
                farm, with group rates for cooperatives.
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-ink-900">Coverage</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                We work across Zambia — including Mkushi, Mpika, Central, Muchinga, Copperbelt and beyond.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5">
          <PlaceholderImage label="field photos" aspect="aspect-[4/3]" />
        </div>
      </Container>
    </section>
  );
}
