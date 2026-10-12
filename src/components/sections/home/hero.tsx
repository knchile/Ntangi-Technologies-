import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";
import { farmMapPath } from "@/lib/data/farmmap";

const capabilities = ["Websites", "Software", "Mobile Apps", "Business Systems", "Online Learning", "Farm Mapping"];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-100">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div>
          <Link
            href={farmMapPath}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-200 bg-gold-50 py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-ink-800 transition-colors hover:border-gold-300 hover:bg-gold-100"
          >
            <span className="rounded-full bg-gold-500 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-ink-900">New</span>
            GPS farm mapping from K2,000 per farm
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Technology that moves your business forward.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            Ntangi Technologies is a Zambian technology company. We design and build the websites,
            software and digital systems that help organisations operate better and grow, and we run our
            own platforms for online learning, event ticketing and GPS farm mapping.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/start-project" size="lg">
              Start a Project <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/services" variant="outline" size="lg">
              Explore Our Solutions
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink-100 pt-6">
            {capabilities.map((c) => (
              <span key={c} className="text-sm font-medium text-ink-500">
                {c}
              </span>
            ))}
          </div>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
