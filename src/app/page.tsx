import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/hero";
import { FarmMapFeature } from "@/components/sections/home/farmmap-feature";
import { Platforms } from "@/components/sections/home/platforms";
import { TrustStrip } from "@/components/sections/home/trust-strip";
import { Problem } from "@/components/sections/home/problem";
import { Solutions } from "@/components/sections/home/solutions";
import { BuildShowcase } from "@/components/sections/home/build-showcase";
import { FeaturedWork } from "@/components/sections/home/featured-work";
import { Process } from "@/components/sections/home/process";
import { WhyNtangi } from "@/components/sections/home/why-ntangi";
import { IndustriesStrip } from "@/components/sections/home/industries-strip";
import { CTASection } from "@/components/sections/cta-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Technology That Moves Your Business Forward",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FarmMapFeature />
      <TrustStrip />
      <Problem />
      <Solutions />
      <Platforms />
      <BuildShowcase />
      <FeaturedWork />
      <Process />
      <WhyNtangi />
      <IndustriesStrip />
      <CTASection />
    </>
  );
}
