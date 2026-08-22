"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { buildExamples, type BuildExample } from "@/lib/data/build-examples";
import { cn } from "@/lib/utils";

const filters: Array<BuildExample["category"] | "All"> = ["All", "Web", "Mobile", "Systems", "Media", "Learning"];

export function BuildShowcase() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const items = active === "All" ? buildExamples : buildExamples.filter((b) => b.category === active);

  return (
    <section className="border-t border-ink-100 bg-ink-50 py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="What we can build for you"
          title="Start imagining what you could build"
          description="A sample of the kinds of digital products and systems we design and develop. If it isn't listed here, ask us — chances are we can still build it."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                active === f
                  ? "border-green-600 bg-green-600 text-white"
                  : "border-ink-200 bg-white text-ink-600 hover:border-ink-400"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.title} className="rounded-lg border border-ink-200 bg-white p-5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-gold-600">{item.category}</span>
              <h3 className="mt-2 font-display text-base font-semibold text-ink-900">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
