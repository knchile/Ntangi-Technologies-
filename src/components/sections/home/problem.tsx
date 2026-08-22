import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const problems = [
  {
    problem: "Manual processes",
    detail: "Staff re-typing the same data into spreadsheets, notebooks and WhatsApp because nothing is connected.",
  },
  {
    problem: "Disconnected systems",
    detail: "Sales, bookings, payments and records living in different places that don't talk to each other.",
  },
  {
    problem: "An outdated website",
    detail: "A site that doesn't reflect how serious your business is — or doesn't generate a single enquiry.",
  },
  {
    problem: "No digital presence",
    detail: "Customers who look for you online and can't find, book or buy from you.",
  },
  {
    problem: "Poor customer experience",
    detail: "Customers waiting on calls and follow-ups for things that should take one click.",
  },
  {
    problem: "Information you can't act on",
    detail: "Reports that take days to compile because nothing is in one place.",
  },
];

export function Problem() {
  return (
    <section className="bg-ink-900 py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-gold-400">The problem</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            Your business shouldn&apos;t be held back by outdated systems.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-300">
            Most businesses don&apos;t lose ground because they aren&apos;t working hard enough. They lose
            ground because the systems behind the work weren&apos;t built for where the business is now.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-300">
            We design and build the technology that closes that gap — so your team spends less time
            fighting the process and more time serving customers.
          </p>
          <Button href="/start-project" variant="gold" size="lg" className="mt-8">
            Fix This For My Business
          </Button>
        </div>

        <div className="lg:col-span-7">
          <ul className="grid gap-px overflow-hidden rounded-xl border border-ink-800 bg-ink-800 sm:grid-cols-2">
            {problems.map((p) => (
              <li key={p.problem} className="bg-ink-900 p-6">
                <p className="font-display text-base font-semibold text-white">{p.problem}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-400">{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
