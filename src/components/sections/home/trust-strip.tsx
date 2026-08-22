import { industries } from "@/lib/data/industries";
import { Container } from "@/components/ui/container";

export function TrustStrip() {
  const loop = [...industries, ...industries];
  return (
    <section className="border-b border-ink-100 bg-ink-50 py-10">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
          Built for organisations across
        </p>
      </Container>
      <div className="relative mt-5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-50 to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-50 to-transparent sm:w-32" />
        <div className="flex w-max animate-marquee items-center gap-10 motion-reduce:animate-none">
          {loop.map((ind, i) => (
            <span key={`${ind.slug}-${i}`} className="whitespace-nowrap text-lg font-semibold text-ink-500">
              {ind.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
