export type Industry = {
  slug: string;
  name: string;
  summary: string;
  needs: string[];
  relatedServiceSlugs: string[];
};

export const industries: Industry[] = [
  {
    slug: "retail",
    name: "Retail",
    summary: "From single stores to multi-branch chains, retailers need to sell, track stock and stay visible online.",
    needs: ["Online ordering & e-commerce", "Point-of-sale & inventory tools", "Customer-facing apps"],
    relatedServiceSlugs: ["web-development", "mobile-app-development", "business-systems"],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    summary: "Hotels, lodges and restaurants run on bookings, rooms, tables and billing — all of which can be one system instead of five.",
    needs: ["Hotel management systems", "Booking & reservation platforms", "Websites that convert to bookings"],
    relatedServiceSlugs: ["business-systems", "web-development"],
  },
  {
    slug: "education",
    name: "Education",
    summary: "Schools and training providers need to deliver and track learning, not just manage admin.",
    needs: ["Learning management systems", "Student portals", "School websites & admissions"],
    relatedServiceSlugs: ["learning-solutions", "web-development"],
  },
  {
    slug: "media",
    name: "Media",
    summary: "Radio, TV and digital media companies need a direct digital presence they control.",
    needs: ["Online radio & streaming", "Station apps & websites", "Content publishing tools"],
    relatedServiceSlugs: ["media-solutions", "mobile-app-development"],
  },
  {
    slug: "finance",
    name: "Finance",
    summary: "Lenders and financial service providers need to manage applications, repayments and compliance accurately.",
    needs: ["Loan management systems", "Payment integrations", "Client & repayment tracking"],
    relatedServiceSlugs: ["business-systems", "software-development"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    summary: "Firms that sell expertise need a credible web presence and systems that keep client work organised.",
    needs: ["Company & practice websites", "Client portals", "Internal workflow tools"],
    relatedServiceSlugs: ["web-development", "software-development"],
  },
  {
    slug: "ngos",
    name: "NGOs & Institutions",
    summary: "Organisations managing programmes, members or beneficiaries need systems built for accountability.",
    needs: ["Programme & member management", "Digital transformation of manual processes", "Reporting-ready data"],
    relatedServiceSlugs: ["digital-transformation", "business-systems"],
  },
  {
    slug: "startups",
    name: "Startups & Entrepreneurs",
    summary: "New ventures need a product built right the first time — website, app or platform — on a realistic budget.",
    needs: ["MVP websites & apps", "Custom platforms", "Technology guidance for early decisions"],
    relatedServiceSlugs: ["web-development", "mobile-app-development", "technology-consulting"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Clinics and healthcare providers need systems that manage patients and appointments reliably.",
    needs: ["Patient & appointment management", "Clinic & facility websites", "Internal record systems"],
    relatedServiceSlugs: ["business-systems", "software-development"],
  },
  {
    slug: "government",
    name: "Government & Public Institutions",
    summary: "Public institutions need dependable digital services that are easy for the public to use.",
    needs: ["Institutional websites", "Public-facing digital services", "Internal management systems"],
    relatedServiceSlugs: ["web-development", "digital-transformation"],
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((i) => i.slug === slug);
}
