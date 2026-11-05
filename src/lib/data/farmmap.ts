import { whatsappLink } from "@/lib/whatsapp";

export { whatsappLink };

/**
 * FarmMap — Ntangi Technologies' GPS mapping and satellite remote sensing service.
 * No prices are published: every farm, block and licence area is quoted on
 * WhatsApp after we know its location and size.
 */

export const farmMapPath = "/farm-mapping";

export const farmMapWhatsApp = whatsappLink(
  "Hello Ntangi Technologies, I'm interested in FarmMap. My location is: ___ and my farm/licence size is: ___"
);

export const quoteLine =
  "Every farm, block and licence area is different. Tell us your location and size and we'll send a quote within 24 hours.";

export type FarmMapOffer = {
  id: string;
  name: string;
  tag: string;
  forWho: string;
  points: string[];
  whatsappMessage: string;
  highlight?: boolean;
  note?: string;
};

export const farmMapOffers: FarmMapOffer[] = [
  {
    id: "boundary",
    name: "Farm Boundary Mapping",
    tag: "GPS field mapping",
    forWho: "Farm owners, buyers checking a farm before they pay, and farmers preparing for title.",
    points: [
      "Boundary mapped on the ground with a survey-grade GNSS receiver",
      "Missing or washed-out beacons located from the approved layout plan",
      "New markers set with the owner where beacons are gone",
      "Professional drawn farm plan with true hectares and corner coordinates",
      "Purchase reports for buyers: location, access route and site notes",
    ],
    whatsappMessage:
      "Hello Ntangi Technologies, I'd like my farm mapped. Farm location and approximate size: ",
  },
  {
    id: "cooperative",
    name: "Group Mapping for Cooperatives",
    tag: "Whole blocks at once",
    forWho: "Cooperatives, farming blocks, farmer groups and outgrower schemes.",
    points: [
      "Every member farm mapped in one field trip",
      "Group rates when farms are booked together",
      "An individual farm plan for every member",
      "Block map and register of farms and hectares",
      "One booking and one payment for the group",
    ],
    whatsappMessage:
      "Hello Ntangi Technologies, I'd like group mapping for our cooperative. Number of farms and location: ",
    highlight: true,
  },
  {
    id: "crop-health",
    name: "Crop Health Monitoring",
    tag: "Satellite remote sensing",
    forWho: "Farmers who want to see problems in the field before they cost the harvest.",
    points: [
      "Satellite crop health maps (NDVI) of your mapped fields",
      "Shows stressed, waterlogged or under-performing patches",
      "Tells you where to check for pests, disease or fertiliser problems",
      "One-off Crop Health Snapshot, or a Season Monitor every two weeks",
      "Delivered on WhatsApp in simple language",
    ],
    whatsappMessage:
      "Hello Ntangi Technologies, I'd like satellite crop health monitoring. My farm location and size: ",
  },
  {
    id: "minerals",
    name: "Mineral Exploration Remote Sensing",
    tag: "For mining licence holders",
    forWho: "Holders of exploration and small-scale mining licences.",
    points: [
      "Alteration mapping: iron oxides and clay minerals",
      "Structural and lineament mapping of faults and fractures",
      "Rock-type mapping across the licence area",
      "Ranked target areas for ground sampling, interpreted by a partner geologist",
      "GPS mapping of licence beacons and sample points",
    ],
    note:
      "Remote sensing identifies targets worth sampling. It does not confirm a deposit – it helps you spend less on trenching and drilling by knowing where to look first.",
    whatsappMessage:
      "Hello Ntangi Technologies, I'd like remote sensing for my mining licence. Mineral, licence area and location: ",
  },
];

export const titleAssist = {
  name: "Title Assist",
  description:
    "Ready to move from a mapped farm to a title deed? We work with a licensed land surveyor partner who carries out the cadastral survey, and we help you through the steps.",
  whatsappMessage: "Hello Ntangi Technologies, I'd like help getting a title deed for my farm. My farm is in: ",
};

export const farmMapProof = [
  { value: "30+", label: "farms mapped for one cooperative" },
  { value: "1,300+", label: "hectares mapped on the ground" },
  { value: "Mkushi", label: "Jubilee MPCS, Masansa" },
];

export const farmMapCoverage = ["Mkushi", "Mpika", "Central", "Muchinga", "Copperbelt", "Lusaka", "and beyond"];

export const farmMapSteps = [
  {
    title: "Contact us",
    description: "Send your location and the size of your farm, block or licence area on WhatsApp.",
  },
  {
    title: "We plan it with you",
    description: "We send a quote and agree the field date or the satellite area with you.",
  },
  {
    title: "Mapping and analysis",
    description: "Our team maps the boundary on the ground, analyses satellite images, or both.",
  },
  {
    title: "Receive your maps",
    description: "Your farm plan, crop health maps or target report, delivered as print, PDF and phone files.",
  },
];

export const farmMapFaqs = [
  {
    q: "Do I need to be present?",
    a: "For boundary mapping, you or someone who knows the boundary must be at the farm on the mapping day. Crop health and mineral remote sensing are done from satellite images, so you only need to send us the location.",
  },
  {
    q: "How long does it take?",
    a: "A farm plan is usually ready within 14 days of field work. Crop Health Snapshots and mineral target reports depend on the area and the season; we confirm the timeline in your quote.",
  },
  {
    q: "Do you work outside Mkushi?",
    a: "Yes. We are based in Lusaka and work across Zambia, including Mpika, Muchinga, Central and the Copperbelt. Cooperatives and groups can book a whole block in one trip.",
  },
  {
    q: "Can you help with title deeds?",
    a: "Yes, through Title Assist. A survey for registering land or issuing a title deed must be done by a licensed land surveyor, so we work with a surveyor partner and help you through the process.",
  },
  {
    q: "What do I receive?",
    a: "Depending on the service: a professional drawn farm plan, the true area in hectares, corner coordinates, a Google Earth file for your phone, crop health maps, or a mineral target report with maps.",
  },
  {
    q: "Can satellites find minerals on my licence?",
    a: "Satellites can't confirm a deposit. They show where the rocks and structures look most promising, so you sample and drill in the right places first and save money. A partner geologist interprets every report.",
  },
];
