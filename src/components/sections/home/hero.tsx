import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";

const capabilities = ["Websites", "Software", "Mobile Apps", "Business Systems", "Digital Transformation"];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-100">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-green-700">
            Zambian-built. Africa-ready.
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Technology that moves your business forward.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            Ntangi Technologies designs and builds the websites, software and digital systems that
            help businesses, organisations and institutions operate better, serve customers and grow.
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
