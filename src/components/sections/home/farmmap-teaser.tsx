import { ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/whatsapp";

export function FarmmapTeaser() {
  return (
    <section className="border-t border-ink-100 bg-ink-50 py-20 sm:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">FarmMap</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance text-ink-900 sm:text-4xl">
            GPS farm mapping, crop health and mineral exploration — from the ground up.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-600">
            Our FarmMap team GPS-maps farm boundaries, monitors crop health by satellite, and helps mining
            licence holders identify where to sample — for farmers, cooperatives and licence holders across
            Zambia, including Mkushi and Mpika.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/farmmap">
              Explore FarmMap <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={waLink()} target="_blank" rel="noopener noreferrer" variant="outline">
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            {["Boundary Mapping", "Crop Health Monitoring", "Mineral Exploration", "Title Assist"].map((label) => (
              <div key={label} className="rounded-lg border border-ink-200 bg-white p-4">
                <p className="font-display text-sm font-semibold text-ink-900">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
