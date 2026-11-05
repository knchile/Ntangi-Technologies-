import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, GraduationCap, LayoutDashboard, Map as MapIcon, Smartphone, Ticket } from "lucide-react";
import { Container } from "@/components/ui/container";

type Need = {
  title: string;
  detail: string;
  href: string;
  external?: boolean;
  hint?: string;
  icon: typeof Globe;
};

const needs: Need[] = [
  {
    title: "A website for my business",
    detail: "Company sites, online shops and booking sites that bring in enquiries.",
    href: "/services/web-development",
    icon: Globe,
  },
  {
    title: "A system to run my business",
    detail: "Payroll, hotel, loans, stock and staff records in one place instead of spreadsheets.",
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
    title: "My farm or licence mapped",
    detail: "GPS boundary maps, crop health from satellite, and mineral remote sensing.",
    href: "/farm-mapping",
    hint: "FarmMap",
    icon: MapIcon,
  },
  {
    title: "Tickets for my event",
    detail: "Sell tickets online with mobile money and scan QR tickets at the door.",
    href: "https://zedtix.com",
    external: true,
    hint: "ZedTix",
    icon: Ticket,
  },
  {
    title: "To learn digital and AI skills",
    detail: "Practical online courses you can pay for with mobile money.",
    href: "https://www.ntangiversity.com",
    external: true,
    hint: "Ntangiversity",
    icon: GraduationCap,
  },
];

export function NeedPicker() {
  return (
    <section className="bg-mist-50 py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-balance text-forest-950 sm:text-4xl">
            What do you need today?
          </h2>
          <p className="mt-3 text-lg text-ink-600">Pick one and we&apos;ll take you straight there.</p>
        </div>

        <ul className="mt-10 grid overflow-hidden rounded-2xl border border-mist-200 bg-white md:grid-cols-2">
          {needs.map((n, i) => {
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
                    <ArrowRight className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:text-green-700" aria-hidden="true" />
                  )}
                </span>
              </>
            );
            return (
              <li
                key={n.title}
                className={
                  // Divider lines between rows (one column on phones, two on tablets and up).
                  `border-mist-200 ${i > 0 ? "border-t" : ""} ${i === 1 ? "md:border-t-0" : ""} ${i % 2 === 1 ? "md:border-l" : ""}`
                }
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
          })}
        </ul>

        <p className="mt-6 text-ink-600">
          Something else?{" "}
          <Link href="/start-project" className="font-bold text-green-700 underline-offset-4 hover:underline">
            Tell us what you&apos;re trying to fix
          </Link>{" "}
          and we&apos;ll recommend the right solution.
        </p>
      </Container>
    </section>
  );
}
