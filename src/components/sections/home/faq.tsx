import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "How much will my website or system cost?",
    a: "It depends on what it needs to do. Tell us about your business and we'll send a written quote with the price and timeline before any work starts, so there are no surprises.",
  },
  {
    q: "Can my customers pay with mobile money?",
    a: "Yes. We've built MTN, Airtel and Zamtel mobile money payments into our own platforms, and we can add them to your website, shop or app.",
  },
  {
    q: "What happens after my site goes live?",
    a: "We stay on. We can host it, keep it secure and up to date, and make changes as your business grows.",
  },
  {
    q: "We're not in Lusaka. Can you still help?",
    a: "Yes. We're based in Lusaka and work with clients across Zambia, in person or over WhatsApp and video calls. FarmMap field teams travel to farms around the country.",
  },
  {
    q: "What's the quickest way to reach you?",
    a: (
      <>
        WhatsApp us on {siteConfig.contact.phoneDisplay}, or{" "}
        <Link href="/start-project" className="font-semibold text-green-700 underline underline-offset-4">
          send us your project details
        </Link>{" "}
        and we&apos;ll reply within one business day.
      </>
    ),
  },
];

export function HomeFaq() {
  return (
    <section className="bg-mist-50 py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-balance text-forest-950 sm:text-4xl">
            Questions people ask before they hire us
          </h2>
        </div>
        <div className="divide-y divide-mist-200 rounded-2xl border border-mist-200 bg-white px-5 sm:px-7 lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist-100 text-lg leading-none text-forest-800 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
