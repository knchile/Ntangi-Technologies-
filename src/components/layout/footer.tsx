import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { services, categories } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { siteConfig } from "@/lib/site-config";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "FarmMap", href: "/farmmap" },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Start a Project", href: "/start-project" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-900 text-ink-300">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Ntangi Technologies — home">
              <Image src="/brand/ntangi-icon-square.png" alt="" width={34} height={34} className="h-8 w-8" />
              <span className="font-display text-lg font-semibold tracking-tight">
                <span className="text-white">Ntangi</span> <span className="text-gold-400">Tech</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
              A Zambian technology company designing and building websites, software and digital systems
              for businesses, organisations and institutions across Africa.
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
              Zambian-built. Africa-ready.
            </p>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">Solutions</h3>
            <ul className="mt-4 space-y-2.5">
              {categories.slice(0, 6).map((c) => {
                const first = services.find((s) => s.category === c.name);
                return (
                  <li key={c.name}>
                    <Link href={first ? `/services/${first.slug}` : "/services"} className="text-sm text-ink-400 transition-colors hover:text-white">
                      {c.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">Industries</h3>
            <ul className="mt-4 space-y-2.5">
              {industries.slice(0, 6).map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries#${i.slug}`} className="text-sm text-ink-400 transition-colors hover:text-white">
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-ink-400 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 shrink-0" /> {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phoneE164}`} className="flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 shrink-0" /> {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-300"
                >
                  Chat on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-ink-500 transition-colors hover:text-ink-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-ink-500 transition-colors hover:text-ink-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
