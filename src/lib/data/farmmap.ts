import { siteConfig } from "@/lib/site-config";

/**
 * FarmMap — Ntangi Technologies' GPS farm mapping service.
 * Prices are in Zambian Kwacha. Update them here and every page that shows
 * FarmMap pricing (home feature, /farm-mapping) picks up the change.
 */

export const farmMapPath = "/farm-mapping";

export function whatsappLink(message: string) {
  return `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const farmMapWhatsApp = whatsappLink(
  "Hello Ntangi Technologies, I'd like to book GPS farm mapping. My farm is in: "
);

export type FarmMapOffer = {
  id: string;
  name: string;
  priceLabel: string;
  priceNote: string;
  forWho: string;
  points: string[];
  whatsappMessage: string;
  highlight?: boolean;
};

export const farmMapOffers: FarmMapOffer[] = [
  {
    id: "farm-map",
    name: "Farm Map",
    priceLabel: "From K3,000",
    priceNote: "per farm",
    forWho: "Farm owners who want to know exactly what they own.",
    points: [
      "Full boundary walked with a GNSS receiver",
      "True farm area in hectares",
      "Printed A3 colour map",
      "PDF and Google Earth (KML) file for your phone",
      "Coordinates of every boundary point",
    ],
    whatsappMessage: "Hello Ntangi Technologies, I'd like a GPS map of my farm. Farm location and approximate size: ",
  },
  {
    id: "purchase-report",
    name: "Farm Purchase Report",
    priceLabel: "From K3,500",
    priceNote: "per farm",
    forWho: "Anyone buying a farm who wants to check it before paying.",
    points: [
      "Confirms the farm's location on the ground",
      "Measured boundary and true size",
      "Access route from the main road",
      "Rivers, streams and site notes",
      "Written report you can share",
    ],
    whatsappMessage: "Hello Ntangi Technologies, I'm buying a farm and would like a Farm Purchase Report. The farm is in: ",
    highlight: true,
  },
  {
    id: "cooperative",
    name: "Cooperative & Group Mapping",
    priceLabel: "K2,000",
    priceNote: "per farm, 10 or more farms",
    forWho: "Cooperatives, farmer groups and outgrower schemes.",
    points: [
      "Individual map for every member",
      "Group rate when farms are booked together",
      "Optional block map of all member farms",
      "A register of farms and hectares",
      "One booking and one payment for the group",
    ],
    whatsappMessage: "Hello Ntangi Technologies, I'd like group farm mapping for our cooperative. Number of farms and location: ",
  },
];

export const farmMapPriceTable = [
  { size: "Up to 50 ha", single: "K3,000" },
  { size: "51 – 100 ha", single: "K4,500" },
  { size: "101 – 150 ha", single: "K6,000" },
  { size: "151 – 240 ha", single: "K7,500" },
];

export const farmMapExtras = [
  { name: "Cooperative block map", price: "K4,000", note: "All member farms on one large map, with a digital copy." },
  { name: "Farms over 240 ha", price: "Quoted", note: "Priced on request after we see the plan or location." },
];

export const farmMapSteps = [
  {
    title: "Book on WhatsApp",
    description: "Tell us where the farm is and roughly how big it is. We confirm the price and a date.",
  },
  {
    title: "Pay a 50% deposit",
    description: "The deposit covers travel and field work. Groups pay one deposit together.",
  },
  {
    title: "We map the farm",
    description: "Our team walks the boundary with a GNSS receiver while you or your guide shows the beacons.",
  },
  {
    title: "Receive your map",
    description: "Your printed map, PDF and Google Earth file are delivered within 14 days of field work.",
  },
];

export const farmMapFaqs = [
  {
    q: "Is this a survey for a title deed?",
    a: "No. FarmMap is GPS mapping for planning, loans, farm purchases and cooperative records. A survey for registering land or issuing a title deed must be done by a registered land surveyor.",
  },
  {
    q: "How accurate is the measurement?",
    a: "We record the boundary on the ground with a GNSS receiver and cross-check it, so the area and shape reflect the boundary shown to us on the day. If beacons are missing, we note it on the map.",
  },
  {
    q: "Do I need to be at the farm?",
    a: "You, or someone who knows the boundary and beacons, must be present on the mapping day to show us the boundary.",
  },
  {
    q: "Where do you work?",
    a: "We are based in Lusaka and travel to farms across Zambia. We confirm the full price, including any travel, before you book.",
  },
  {
    q: "When is the best time to book?",
    a: "The dry season, roughly May to early November. Once the rains start, rivers fill and some farm roads become hard to reach.",
  },
];
