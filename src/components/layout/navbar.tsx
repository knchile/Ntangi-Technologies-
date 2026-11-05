"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { categories, services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const primaryLinks = [
  { label: "FarmMap", href: "/farmmap" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<"solutions" | "industries" | null>(null);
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
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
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
      <nav className="mx-auto flex h-18 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          <NavDropdown
            label="Solutions"
            isOpen={openMenu === "solutions"}
            onToggle={() => setOpenMenu(openMenu === "solutions" ? null : "solutions")}
            panel={<SolutionsPanel />}
          />
          <NavDropdown
            label="Industries"
            isOpen={openMenu === "industries"}
            onToggle={() => setOpenMenu(openMenu === "industries" ? null : "industries")}
            panel={<IndustriesPanel />}
          />
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3.5 py-2 text-[0.9375rem] font-medium text-ink-700 transition-colors hover:bg-ink-100 hover:text-ink-900"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href="/start-project" size="md">
            {siteConfig.cta.primary}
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
  panel,
}: {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  panel: React.ReactNode;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-[0.9375rem] font-medium transition-colors",
          isOpen ? "bg-ink-100 text-ink-900" : "text-ink-700 hover:bg-ink-100 hover:text-ink-900"
        )}
      >
        {label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
      </button>
      {isOpen && (
        <div className="absolute left-1/2 top-full z-50 w-screen max-w-3xl -translate-x-1/2 pt-3">
          <div className="animate-fade-up overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card-hover">
            {panel}
          </div>
        </div>
      )}
    </div>
  );
}

function SolutionsPanel() {
  return (
    <div className="grid grid-cols-3 gap-x-8 gap-y-6 p-8">
      {categories.map((cat) => (
        <div key={cat.name}>
          <p className="text-xs font-semibold uppercase tracking-wide text-green-700">{cat.name}</p>
          <ul className="mt-3 space-y-2">
            {services
              .filter((s) => s.category === cat.name)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-ink-700 transition-colors hover:text-green-700"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
      <div className="col-span-3 flex items-center justify-between rounded-lg bg-ink-50 px-5 py-4">
        <p className="text-sm text-ink-600">Not sure what you need?</p>
        <Link
          href="/services"
          className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 hover:text-green-800"
        >
          View all solutions <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function IndustriesPanel() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-2 p-8">
      {industries.map((i) => (
        <Link
          key={i.slug}
          href={`/industries#${i.slug}`}
          className="rounded-md px-3 py-2 text-sm text-ink-700 transition-colors hover:bg-ink-50 hover:text-green-700"
        >
          {i.name}
        </Link>
      ))}
    </div>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState<"solutions" | "industries" | null>(null);
  return (
    <div className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-white lg:hidden">
      <div className="flex flex-col gap-1 px-5 pb-10 pt-4">
        <MobileAccordion
          label="Solutions"
          open={open === "solutions"}
          onToggle={() => setOpen(open === "solutions" ? null : "solutions")}
        >
          {categories.map((cat) => (
            <div key={cat.name} className="mb-4">
              <p className="px-3 text-xs font-semibold uppercase tracking-wide text-green-700">{cat.name}</p>
              {services
                .filter((s) => s.category === cat.name)
                .map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block rounded-md px-3 py-2.5 text-[0.9375rem] text-ink-700"
                  >
                    {s.name}
                  </Link>
                ))}
            </div>
          ))}
        </MobileAccordion>

        <MobileAccordion
          label="Industries"
          open={open === "industries"}
          onToggle={() => setOpen(open === "industries" ? null : "industries")}
        >
          {industries.map((i) => (
            <Link key={i.slug} href={`/industries#${i.slug}`} className="block rounded-md px-3 py-2.5 text-[0.9375rem] text-ink-700">
              {i.name}
            </Link>
          ))}
        </MobileAccordion>

        {primaryLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-md px-3 py-3.5 text-[0.9375rem] font-medium text-ink-900 border-b border-ink-100"
          >
            {link.label}
          </Link>
        ))}

        <div className="mt-6 flex flex-col gap-3">
          <Button href="/start-project" size="lg" className="w-full">
            {siteConfig.cta.primary}
          </Button>
          <Button href="/contact" variant="outline" size="lg" className="w-full">
            Talk to Us
          </Button>
        </div>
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
        className="flex w-full items-center justify-between px-3 py-3.5 text-[0.9375rem] font-medium text-ink-900"
      >
        {label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="pb-3">{children}</div>}
    </div>
  );
}
