import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/hero";
import { NeedPicker } from "@/components/sections/home/need-picker";
import { LandServices } from "@/components/sections/home/land-services";
import { FeaturedWork } from "@/components/sections/home/featured-work";
import { Process } from "@/components/sections/home/process";
import { HomeFaq } from "@/components/sections/home/faq";
import { CTASection } from "@/components/sections/cta-section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — Websites, Software & Farm Mapping in Zambia` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <NeedPicker />
      <LandServices />
      <FeaturedWork />
      <Process />
      <HomeFaq />
      <CTASection />
    </>
  );
}
