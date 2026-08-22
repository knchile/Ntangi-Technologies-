import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

const reasons = [
  {
    title: "Business-first thinking",
    description: "We don't build technology for its own sake. Every recommendation starts with what actually moves your business forward.",
  },
  {
    title: "Practical solutions",
    description: "We focus on what your team can realistically use and maintain — not the most impressive-sounding option.",
  },
  {
    title: "One technology partner",
    description: "Website, software, mobile app or business system — you work with one team that understands the whole picture.",
  },
  {
    title: "Built for Africa",
    description: "We design around the realities of African businesses and users: connectivity, devices, payments and how people actually work.",
  },
  {
    title: "Long-term partnership",
    description: "We don't disappear after launch. We support, maintain and build the next system as your business grows.",
  },
];

export function WhyNtangi() {
  return (
    <section className="border-t border-ink-100 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeader eyebrow="Why Ntangi Technologies" title="A technology partner, not just a vendor" />
        </div>
        <div className="lg:col-span-8">
          <dl className="divide-y divide-ink-100 border-y border-ink-100">
            {reasons.map((r, i) => (
              <div key={r.title} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <dt className="sm:col-span-4">
                  <span className="mr-2 font-display text-sm text-ink-500">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-base font-semibold text-ink-900">{r.title}</span>
                </dt>
                <dd className="text-sm leading-relaxed text-ink-600 sm:col-span-8">{r.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
