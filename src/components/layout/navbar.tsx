"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { categories, services, serviceHref } from "@/lib/data/services";
import { family } from "@/lib/data/family";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const primaryLinks = [
  { label: "FarmMap", href: "/farm-mapping" },
  { label: "Our work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

type MenuId = "services" | "platforms";

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Close any open menu when the route changes. Adjusting state during
  // render (rather than in an effect) avoids an extra render pass.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={navRef as React.RefObject<HTMLElement>}
        className={cn(
          "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow",
          scrolled ? "border-ink-200 shadow-[0_1px_0_rgba(21,23,26,0.04)]" : "border-transparent"
        )}
      >
        <nav className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">
            <NavDropdown
              label="Services"
              isOpen={openMenu === "services"}
              onToggle={() => setOpenMenu(openMenu === "services" ? null : "services")}
            >
              <ServicesPanel />
            </NavDropdown>
            <NavDropdown
              label="Our platforms"
              isOpen={openMenu === "platforms"}
              onToggle={() => setOpenMenu(openMenu === "platforms" ? null : "platforms")}
              narrow
            >
              <PlatformsPanel />
            </NavDropdown>
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={cn(
                  "rounded-md px-3.5 py-2 text-[0.9375rem] font-semibold transition-colors hover:bg-mist-100 hover:text-ink-900",
                  pathname === link.href ? "text-green-700" : "text-ink-700"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center gap-2 rounded-md px-3 text-[0.9375rem] font-semibold text-green-700 transition-colors hover:bg-green-50 xl:inline-flex"
            >
              <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <Button href="/start-project" variant="gold">
              Get a free quote
            </Button>
          </div>

          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-900 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>
      {mobileOpen && <MobileMenu />}
    </>
  );
}

function NavDropdown({
  label,
  isOpen,
  onToggle,
  narrow = false,
  children,
}: {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  narrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-[0.9375rem] font-semibold transition-colors",
          isOpen ? "bg-mist-100 text-ink-900" : "text-ink-700 hover:bg-mist-100 hover:text-ink-900"
        )}
      >
        {label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
      </button>
      {isOpen && (
        <div
          className={cn(
            "absolute left-1/2 top-full z-50 w-screen -translate-x-1/2 pt-3",
            narrow ? "max-w-md" : "max-w-3xl"
          )}
        >
          <div className="overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card-hover">{children}</div>
        </div>
      )}
    </div>
  );
}

function ServicesPanel() {
  return (
    <div className="grid grid-cols-3 gap-x-8 gap-y-6 p-7">
      {categories.map((cat) => (
        <div key={cat.name}>
          <p className="text-sm font-bold text-forest-800">{cat.name}</p>
          <ul className="mt-2.5 space-y-2">
            {services
              .filter((s) => s.category === cat.name)
              .map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s)} className="text-sm text-ink-600 transition-colors hover:text-green-700">
                    {s.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
      <div className="col-span-3 flex items-center justify-between rounded-lg bg-mist-50 px-5 py-4">
        <p className="text-sm text-ink-600">Not sure what you need? Tell us the problem and we&apos;ll recommend a fix.</p>
        <Link href="/start-project" className="text-sm font-bold text-green-700 hover:text-green-800">
          Get a free quote
        </Link>
      </div>
    </div>
  );
}

function PlatformsPanel() {
  return (
    <ul className="divide-y divide-ink-100 p-2">
      {family
        .filter((f) => f.id !== "solutions")
        .map((f) => (
          <li key={f.id}>
            <FamilyLink member={f} className="flex items-start justify-between gap-4 rounded-lg px-4 py-3.5 hover:bg-mist-50">
              <span>
                <span className="block font-display text-base font-semibold text-ink-900">{f.name}</span>
                <span className="mt-0.5 block text-sm text-ink-600">{f.description}</span>
              </span>
              {f.external && <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-400" aria-label="Opens in a new tab" />}
            </FamilyLink>
          </li>
        ))}
    </ul>
  );
}

function FamilyLink({
  member,
  className,
  children,
}: {
  member: (typeof family)[number];
  className?: string;
  children: React.ReactNode;
}) {
  return member.external ? (
    <a href={member.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={member.href} className={className}>
      {children}
    </Link>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState<MenuId | null>(null);
  return (
    <div className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-white lg:hidden">
      <div className="flex flex-col gap-1 px-5 pb-28 pt-4">
        <MobileAccordion label="Services" open={open === "services"} onToggle={() => setOpen(open === "services" ? null : "services")}>
          {categories.map((cat) => (
            <div key={cat.name} className="mb-3">
              <p className="px-3 text-sm font-bold text-forest-800">{cat.name}</p>
              {services
                .filter((s) => s.category === cat.name)
                .map((s) => (
                  <Link key={s.slug} href={serviceHref(s)} className="block rounded-md px-3 py-2.5 text-[0.9375rem] text-ink-700">
                    {s.name}
                  </Link>
                ))}
            </div>
          ))}
        </MobileAccordion>

        <MobileAccordion label="Our platforms" open={open === "platforms"} onToggle={() => setOpen(open === "platforms" ? null : "platforms")}>
          {family
            .filter((f) => f.id !== "solutions")
            .map((f) => (
              <FamilyLink key={f.id} member={f} className="block rounded-md px-3 py-2.5">
                <span className="block text-[0.9375rem] font-semibold text-ink-900">{f.name}</span>
                <span className="block text-sm text-ink-500">{f.role}</span>
              </FamilyLink>
            ))}
        </MobileAccordion>

        {primaryLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="border-b border-ink-100 px-3 py-3.5 text-[0.9375rem] font-semibold text-ink-900"
          >
            {link.label}
          </Link>
        ))}

        <a
          href={`tel:${siteConfig.contact.phoneE164}`}
          className="mt-4 px-3 text-[0.9375rem] font-semibold text-green-700"
        >
          Call {siteConfig.contact.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

function MobileAccordion({
  label,
  open,
  onToggle,
  children,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-ink-100">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-3 py-3.5 text-[0.9375rem] font-semibold text-ink-900"
      >
        {label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="pb-3">{children}</div>}
    </div>
  );
}
