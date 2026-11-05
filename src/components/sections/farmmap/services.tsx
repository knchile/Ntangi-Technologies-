import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { farmmapServices } from "@/lib/data/farmmap";
import { PlaceholderImage } from "./placeholder-image";
import { cn } from "@/lib/utils";

const IMAGE_LABELS: Record<string, string> = {
  "farm-boundary-mapping": "sample farm plan",
  "crop-health-monitoring": "sample NDVI crop health map",
  "mineral-exploration-remote-sensing": "sample mineral target map",
};

export function FarmmapServices() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="What we offer"
          title="Four ways to see your land clearly"
          description="From a single farm boundary to a full cooperative block, or a mining licence area — mapped, monitored and documented."
        />

        <div className="mt-14 space-y-16">
          {farmmapServices.map((service, i) => {
            const imageLabel = IMAGE_LABELS[service.slug];
            const imageOnRight = i % 2 === 0;

            return (
              <div
                key={service.slug}
                id={service.slug}
                className={cn(
                  "scroll-mt-24 grid gap-8",
                  imageLabel ? "lg:grid-cols-12 lg:gap-10" : ""
                )}
              >
                {imageLabel && (
                  <div className={cn("lg:col-span-5", imageOnRight ? "lg:order-2" : "")}>
                    <PlaceholderImage label={imageLabel} aspect="aspect-[4/3]" />
                  </div>
                )}
                <div className={imageLabel ? cn("lg:col-span-7", imageOnRight ? "lg:order-1" : "") : ""}>
                  <span className="font-display text-sm text-ink-300">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink-900">{service.name}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-600">{service.summary}</p>

                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {service.details.map((d) => (
                      <li key={d} className="flex gap-2 text-sm leading-relaxed text-ink-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  {service.honestNote && (
                    <p className="mt-6 max-w-2xl border-l-2 border-gold-500 bg-gold-50 py-3 pl-4 text-sm leading-relaxed text-ink-700">
                      {service.honestNote}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-ink-400">Ideal for</span>
                    {service.idealFor.map((g) => (
                      <Badge key={g} variant="ink">
                        {g}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
