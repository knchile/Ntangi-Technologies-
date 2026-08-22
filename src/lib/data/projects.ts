export type CaseStudy = {
  slug: string;
  client: string;
  category: string;
  year?: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  result?: string;
  /** Live, publicly visitable URL — only set when one exists. */
  liveUrl?: string;
};

// Real, verified project work. We do not fabricate client names, results
// or screenshots. `result` is left out unless a specific outcome has been
// confirmed with the client — a case study can stand on problem/solution
// alone.
export const projects: CaseStudy[] = [
  {
    slug: "whispers-lodge",
    client: "Whispers Lodge",
    category: "Digital Products",
    summary: "A booking-ready website for a boutique lodge in Munali, Lusaka.",
    problem:
      "Whispers Lodge needed an online presence that matched the quiet, boutique experience they offer — somewhere guests could see rooms and rates and get in touch directly, instead of relying on word of mouth.",
    solution:
      "We designed and built a website covering their three room categories (Comfort, Comfort Plus and Executive), rates, amenities and a photo gallery, with direct contact via phone, email and WhatsApp.",
    technologies: ["Website", "Room & Rate Listings", "WhatsApp Contact"],
    liveUrl: "https://www.whisperslodge.com",
  },
  {
    slug: "rayema-enterprise",
    client: "Rayema Enterprise",
    category: "Digital Products",
    summary: "A multi-service business website spanning company registration, immigration, solar, real estate, mining support, travel and logistics.",
    problem:
      "Rayema Enterprise runs eight distinct service lines — from business registration and immigration to solar energy and real estate. They needed one website that could present all of it clearly to entrepreneurs, investors and families, without it feeling like a cluttered directory.",
    solution:
      "We designed and built a website with a dedicated section for each service line, clear navigation between them, and a contact form to capture enquiries.",
    technologies: ["Website", "Multi-service Business Site", "Enquiry Forms"],
    liveUrl: "https://www.rayemaenterprise.com",
  },
  {
    slug: "ntangiversity",
    client: "Ntangiversity",
    category: "Learning Technology",
    summary: "A mobile-first AI and digital skills learning platform built for African learners.",
    problem:
      "An African-focused learning platform needed to work around two realities most learning platforms ignore: most learners are on mobile, and most don't have a credit card to pay with.",
    solution:
      "We built a mobile-first learning platform with courses across five tracks — AI Skills, Digital Skills, Entrepreneurship, Technology and Income Generation — mobile money payments (MTN, Airtel, Zamtel), an AI learning assistant, and verifiable certificates on completion.",
    technologies: ["Learning Platform", "Mobile Money Payments", "AI Learning Assistant", "Certification"],
    liveUrl: "https://www.ntangiversity.com",
  },
  {
    slug: "mise-radio-capital-fm",
    client: "Mise Radio & Capital FM",
    category: "Media Technology",
    summary: "Websites and online streaming platforms for two Zambian radio stations.",
    problem:
      "Mise Radio and Capital FM could be heard over the air, but had no branded home online and no way for listeners to stream a station from anywhere with a signal.",
    solution:
      "We built websites and online streaming platforms for both stations, giving each a branded digital presence and listeners a way to tune in online, not just over the air.",
    technologies: ["Website", "Online Radio Streaming"],
  },
  {
    slug: "yango-food-raffle-draw",
    client: "Yango Food",
    category: "Digital Products",
    summary: "A custom raffle draw system built to run Yango Food's iPhone 17 Pro giveaway.",
    problem:
      "Running a large giveaway by hand doesn't scale, and it's hard for entrants to trust a manual draw is actually fair.",
    solution:
      "We built a custom raffle and draw system to manage entries and run the draw for Yango Food's iPhone 17 Pro giveaway — giving them a repeatable tool for future promotions rather than a one-off spreadsheet.",
    technologies: ["Web Application", "Raffle & Draw System"],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
