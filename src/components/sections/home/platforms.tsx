import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { farmMapPath } from "@/lib/data/farmmap";

const platforms = [
  {
    name: "Ntangiversity",
    tag: "Online learning",
    description:
      "Practical online courses in AI, digital skills, web development and business, built for learners in Zambia and across Africa.",
    href: "https://ntangiversity.com",
    linkLabel: "ntangiversity.com",
    external: true,
  },
  {
    name: "ZedTix",
    tag: "Event ticketing",
    description:
      "Online ticket sales and event management for organisers, with mobile payments and QR-code tickets at the door.",
    href: "https://zedtix.com",
    linkLabel: "zedtix.com",
    external: true,
  },
  {
    name: "FarmMap",
    tag: "GPS farm mapping",
    description:
      "Field mapping of farm boundaries and true hectares for farm owners, buyers and cooperatives.",
    href: farmMapPath,
    linkLabel: "See prices",
    external: false,
  },
];

export function Platforms() {
  return (
    <section className="border-t border-ink-100 bg-ink-50 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Our own platforms"
          title="We don't just build for clients. We run our own products."
          description="The same team that builds your system runs these platforms every day, so we know what it takes to keep technology working for real customers."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {platforms.map((p) => {
            const content = (
              <>
                <div className="flex items-start justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold-700">{p.tag}</span>
                  <ArrowUpRight className="h-4 w-4 text-ink-300 transition-colors group-hover:text-green-600" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{p.description}</p>
                <span className="mt-5 text-sm font-semibold text-green-700 group-hover:text-green-800">{p.linkLabel}</span>
              </>
            );
            const className =
              "group flex flex-col rounded-xl border border-ink-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-green-300 hover:shadow-card";
            return p.external ? (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className={className}>
                {content}
              </a>
            ) : (
              <Link key={p.name} href={p.href} className={className}>
                {content}
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
