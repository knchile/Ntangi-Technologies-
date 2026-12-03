import Link from "next/link";
import Image from "next/image";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { services, categories, serviceHref } from "@/lib/data/services";
import { family } from "@/lib/data/family";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Our work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Get a free quote", href: "/start-project" },
  { label: "Contact", href: "/contact" },
];

const linkClass = "text-sm text-green-100/70 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-forest-950 text-green-100/70">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Ntangi Technologies, home">
              <Image src="/brand/ntangi-icon-square.png" alt="" width={48} height={48} className="h-12 w-12" />
              <span className="font-display text-xl font-bold tracking-tight">
                <span className="text-white">Ntangi</span> <span className="text-gold-300">Tech</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Ntangi Technologies is a Zambian company providing environmental services, GPS land mapping,
              satellite remote sensing and digital systems, and we run Ntangiversity, ZedTix and FarmMap.
            </p>
            <ul className="mt-6 space-y-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phoneE164}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" /> Call {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className={`inline-flex items-center gap-2 ${linkClass}`}>
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <FooterColumn title="The Ntangi family" className="col-span-2 sm:col-span-1 lg:col-span-3">
            {family.map((f) => (
              <li key={f.id}>
                {f.external ? (
                  <a href={f.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {f.name}<span className="block text-xs text-green-100/40">{f.role}</span>
                  </a>
                ) : (
                  <Link href={f.href} className={linkClass}>
                    {f.name}<span className="block text-xs text-green-100/40">{f.role}</span>
                  </Link>
                )}
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Services" className="col-span-1 lg:col-span-3">
            {categories.map((c) => {
              const first = services.find((s) => s.category === c.name);
              return (
                <li key={c.name}>
                  <Link href={first ? serviceHref(first) : "/services"} className={linkClass}>
                    {c.name}
                  </Link>
                </li>
              );
            })}
          </FooterColumn>

          <FooterColumn title="Company" className="col-span-1 lg:col-span-2">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-green-100/50">
            &copy; {new Date().getFullYear()} {siteConfig.name} · {siteConfig.contact.address} · Business Reg. No.{" "}
            {siteConfig.registration.businessNumber}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-green-100/50 transition-colors hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="text-xs text-green-100/50 transition-colors hover:text-white">
              Terms of service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h3 className="font-display text-base font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}
