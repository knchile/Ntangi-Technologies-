export type FarmmapService = {
  slug: string;
  name: string;
  summary: string;
  details: string[];
  idealFor: string[];
  honestNote?: string;
};

export const farmmapServices: FarmmapService[] = [
  {
    slug: "farm-boundary-mapping",
    name: "Farm Boundary Mapping",
    summary: "GPS boundary mapping with survey-grade handheld GNSS — so your farm's edges are documented, not guessed.",
    details: [
      "Survey-grade handheld GNSS boundary mapping",
      "Locating missing or washed-out beacons from approved layout plans",
      "Setting new markers together with the owner(s)",
      "A professional drawn farm plan with area, corner coordinates and boundary length",
    ],
    idealFor: ["Cooperatives & farming blocks", "Buyers doing pre-purchase checks", "Farmers preparing for title"],
  },
  {
    slug: "crop-health-monitoring",
    name: "Crop Health Monitoring",
    summary: "Satellite-based crop health maps (NDVI) for your mapped fields, so you know where to check before problems spread.",
    details: [
      "Satellite NDVI crop health maps for your mapped fields",
      "Shows stressed, waterlogged or under-performing areas",
      "One-off Crop Health Snapshot, or a Season Monitor with updates every two weeks from planting to harvest",
      "Delivered on WhatsApp in simple, plain language — no GIS jargon",
    ],
    idealFor: ["Commercial & block farmers", "Cooperatives tracking multiple fields", "Anyone chasing down pest, disease or fertiliser issues early"],
  },
  {
    slug: "mineral-exploration-remote-sensing",
    name: "Mineral Exploration Remote Sensing",
    summary: "Satellite mapping for mining licence holders — rank target areas before you spend on ground sampling.",
    details: [
      "Alteration mapping (iron oxides, clays)",
      "Structural / lineament mapping",
      "Rock-type mapping to identify and rank target areas for ground sampling",
      "Interpretation by a partner geologist",
      "GPS mapping of licence beacons and sample points",
    ],
    idealFor: ["Mining licence holders", "Exploration teams planning a sampling campaign"],
    honestNote:
      "Remote sensing identifies targets worth sampling. It does not confirm a deposit – it helps you spend less on trenching and drilling by knowing where to look first.",
  },
  {
    slug: "title-assist",
    name: "Title Assist",
    summary: "Help moving from a mapped farm to a title deed, working with a licensed land surveyor partner.",
    details: [
      "Guidance from a mapped farm through to the title process",
      "Cadastral survey carried out by our licensed land surveyor partner",
      "Coordination so your boundary data feeds straight into the title application",
    ],
    idealFor: ["Farmers ready to formalise ownership", "Cooperatives allocating titled plots to members"],
  },
];

export const farmmapFaqs: { question: string; answer: string }[] = [
  {
    question: "Do I need to be present?",
    answer:
      "For boundary mapping, yes — we need you or a representative on-site to confirm beacons, corners and any disputed edges as we go. Satellite work (crop health, mineral exploration) doesn't require you on-site.",
  },
  {
    question: "How long does it take?",
    answer:
      "A single farm boundary usually takes a day in the field, plus a few days to deliver your plan. Satellite crop health and mineral exploration reports typically take a few working days to process and deliver. Group/cooperative mapping is scheduled as a block over several days depending on the number of farms.",
  },
  {
    question: "Do you work outside Mkushi?",
    answer:
      "Yes. We're based to serve Mkushi and Mpika first, but we work across Zambia — including Central, Muchinga and Copperbelt provinces and beyond. Tell us your location and we'll confirm.",
  },
  {
    question: "Can you help with title deeds?",
    answer:
      "Yes, through our Title Assist service — we work with a licensed land surveyor partner for the cadastral survey and help you move from a mapped farm toward a title deed.",
  },
  {
    question: "What do I receive?",
    answer:
      "For boundary mapping: a professional drawn farm plan with area, corner coordinates and boundary length. For crop health: NDVI maps delivered on WhatsApp in plain language. For mineral exploration: target maps with geologist interpretation, plus GPS data for beacons and sample points.",
  },
  {
    question: "Can satellites find minerals on my licence?",
    answer:
      "Not directly. Remote sensing identifies targets worth sampling — it does not confirm a deposit. It helps you spend less on trenching and drilling by knowing where to look first.",
  },
];

export const farmmapProcess = [
  { number: "01", title: "Contact us", description: "WhatsApp or the quote form — tell us your location and roughly what you need." },
  { number: "02", title: "We plan the visit with you", description: "We confirm scope, timing and what to expect, together with you." },
  { number: "03", title: "Field mapping / satellite analysis", description: "GPS boundary work on-site, or satellite analysis of your fields or licence area." },
  { number: "04", title: "You receive your maps and report", description: "Your farm plan, NDVI map or mineral target map, explained in plain language." },
];
