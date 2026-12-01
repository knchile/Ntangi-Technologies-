import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Leaf,
  Map as MapIcon,
  Satellite,
  ScrollText,
  Smartphone,
  Ticket,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { farmMapFromPrice } from "@/lib/data/farmmap";

type Need = {
  title: string;
  detail: string;
  href: string;
  external?: boolean;
  hint?: string;
  icon: typeof Globe;
};

type Group = { id: string; label: string; needs: Need[] };

const groups: Group[] = [
  {
    id: "business",
    label: "For your business",
    needs: [
      {
        title: "A website for my business",
        detail: "Company sites, online shops and booking sites that bring in enquiries.",
        href: "/services/web-development",
        icon: Globe,
      },
      {
        title: "A system to run my business",
        detail: "Payroll, hotel, loans, stock and staff records in one place.",
        href: "/services/business-systems",
        icon: LayoutDashboard,
      },
      {
        title: "A mobile app",
        detail: "Android and iOS apps for your customers, staff or field teams.",
        href: "/services/mobile-app-development",
        icon: Smartphone,
      },
      {
        title: "Tickets for my event",
        detail: "Sell tickets online with mobile money and scan QR tickets at the door.",
        href: "https://zedtix.com",
        external: true,
        hint: "ZedTix",
        icon: Ticket,
      },
    ],
  },
  {
    id: "land",
    label: "For your farm, land or mine",
    needs: [
      {
        title: "My farm mapped",
        detail: "Boundary walked and beaconed, true hectares and a professional Farm Map.",
        href: "/farm-mapping",
        hint: `From ${farmMapFromPrice}`,
        icon: MapIcon,
      },
      {
        title: "A title deed for my land",
        detail: "We take you from Farm Map to certificate of title.",
        href: "/services/title-assist",
        hint: "Title Assist",
        icon: ScrollText,
      },
      {
        title: "Satellite maps of my crops or licence",
        detail: "Crop health through the season, or a full map of your mining licence area.",
        href: "/services/remote-sensing",
        icon: Satellite,
      },
      {
        title: "Environmental compliance for my project",
        detail: "ESPB and ESIS reports, water and air monitoring, waste management and remediation.",
        href: "/services/environmental-services",
        icon: Leaf,
      },
    ],
  },
];

function NeedRow({ n, i }: { n: Need; i: number }) {
  const Icon = n.icon;
  const className =
    "group flex h-full items-center gap-4 p-5 transition-colors hover:bg-mist-50 focus-visible:bg-mist-50 sm:gap-5 sm:p-6";
  const body = (
    <>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700 transition-colors group-hover:bg-green-600 group-hover:text-white">
        <Icon className="h-5.5 w-5.5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg font-semibold text-ink-900">{n.title}</span>
        <span className="mt-0.5 block text-sm leading-relaxed text-ink-600">{n.detail}</span>
        {n.hint && <span className="mt-1 block text-sm font-bold text-gold-700 sm:hidden">{n.hint}</span>}
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        {n.hint && <span className="hidden text-sm font-bold text-gold-700 sm:block">{n.hint}</span>}
        {n.external ? (
          <ArrowUpRight className="h-5 w-5 text-ink-400 group-hover:text-green-700" aria-label="Opens in a new tab" />
        ) : (
          <ArrowRight
            className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-green-700"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  );
  return (
    <li
      className={`border-mist-200 ${i > 0 ? "border-t" : ""} ${i === 1 ? "md:border-t-0" : ""} ${i % 2 === 1 ? "md:border-l" : ""}`}
    >
      {n.external ? (
        <a href={n.href} target="_blank" rel="noopener noreferrer" className={className}>
          {body}
        </a>
      ) : (
        <Link href={n.href} className={className}>
          {body}
        </Link>
      )}
    </li>
  );
}

export function NeedPicker() {
  return (
    <section id="start" className="scroll-mt-20 bg-mist-50 py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-balance text-forest-950 sm:text-4xl">
            What do you need today?
          </h2>
          <p className="mt-3 text-lg text-ink-600">Pick one and we&apos;ll take you straight there.</p>
        </div>

        <div className="mt-10 grid gap-8">
          {groups.map((g) => (
            <div key={g.id} id={`need-${g.id}`} className="scroll-mt-24">
              <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-green-700">{g.label}</h3>
              <ul className="mt-3 grid overflow-hidden rounded-2xl border border-mist-200 bg-white md:grid-cols-2">
                {g.needs.map((n, i) => (
                  <NeedRow key={n.title} n={n} i={i} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-ink-600">
          Want to learn digital and AI skills?{" "}
          <a
            href="https://www.ntangiversity.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-green-700 underline-offset-4 hover:underline"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" /> Ntangiversity
          </a>
          . Something else?{" "}
          <Link href="/start-project" className="font-bold text-green-700 underline-offset-4 hover:underline">
            Tell us what you&apos;re trying to fix
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
