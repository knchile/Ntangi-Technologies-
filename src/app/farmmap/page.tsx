import type { Metadata } from "next";
import Script from "next/script";
import { FarmmapHero } from "@/components/sections/farmmap/hero";
import { FarmmapProof } from "@/components/sections/farmmap/proof";
import { FarmmapServices } from "@/components/sections/farmmap/services";
import { FarmmapProcess } from "@/components/sections/farmmap/process";
import { FarmmapFaq } from "@/components/sections/farmmap/faq";
import { FarmmapCta } from "@/components/sections/farmmap/cta";
import { FloatingWhatsAppButton } from "@/components/sections/farmmap/floating-whatsapp-button";
import { farmmapServices, farmmapFaqs } from "@/lib/data/farmmap";
import { siteConfig } from "@/lib/site-config";

const title = "FarmMap — GPS Farm Mapping & Crop & Mineral Monitoring in Zambia";
const description =
  "GPS farm boundary mapping, satellite crop health monitoring, mineral exploration remote sensing and title assistance — for farmers, cooperatives and mining licence holders in Mkushi, Mpika and across Zambia. Request a quote.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "GPS farm mapping Zambia",
    "farm boundary mapping Mkushi",
    "crop health satellite monitoring Zambia",
    "remote sensing mineral exploration Zambia",
    "farm boundary survey Zambia",
    "NDVI crop monitoring Zambia",
  ],
  alternates: { canonical: "/farmmap" },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/farmmap`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const farmmapSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "FarmMap",
  serviceType: "GPS land surveying, satellite crop and mineral remote sensing",
  provider: {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneE164,
    email: siteConfig.contact.email,
  },
  areaServed: {
    "@type": "Country",
    name: "Zambia",
  },
  description,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "FarmMap services",
    itemListElement: farmmapServices.map((s) => ({
      "@type": "Service",
      name: s.name,
      description: s.summary,
    })),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: farmmapFaqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FarmmapPage() {
  return (
    <>
      <Script
        id="farmmap-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(farmmapSchema) }}
      />
      <Script
        id="farmmap-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FarmmapHero />
      <FarmmapProof />
      <FarmmapServices />
      <FarmmapProcess />
      <FarmmapFaq />
      <FarmmapCta />
      <FloatingWhatsAppButton />
    </>
  );
}
