import { whatsappLink } from "@/lib/whatsapp";

export { whatsappLink };

/**
 * FarmMap — Ntangi Technologies' GPS farm mapping service.
 * Only the "from" price is public; every job is quoted on WhatsApp.
 * Update the anchor here and every page that shows FarmMap pricing
 * (home hero, home feature, /farm-mapping) picks up the change.
 */

export const farmMapPath = "/farm-mapping";

/** The one public price. Full quotes are sent on WhatsApp. */
export const farmMapFromPrice = "K3,500";

export const farmMapWhatsApp = whatsappLink(
  "Hello Ntangi Technologies, I'd like a quote for GPS farm mapping. My farm is in: "
);

/** Proof from the Jubilee MPCS cooperative job, Mkushi, Oct–Nov 2026. */
export const farmMapProof = [
  { value: "59", label: "farms mapped for one cooperative" },
  { value: "2,200 ha", label: "of farmland walked and beaconed" },
  { value: "1,060 ha", label: "family block beaconed in a single day" },
];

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
    priceLabel: `From ${farmMapFromPrice}`,
    priceNote: "per farm",
    forWho: "Farm owners who want to know exactly where their farm ends.",
    points: [
      "Boundary located from the approved layout plan and walked with a GNSS receiver",
      "New beacons placed with you where old ones are missing",
      "Professional A3 Farm Map with beacon coordinates",
      "Farm Map report, plus GPS, Google Earth and phone map files",
      "True farm area in hectares",
    ],
    whatsappMessage: "Hello Ntangi Technologies, I'd like a GPS map of my farm. Farm location and approximate size: ",
    highlight: true,
  },
  {
    id: "purchase-report",
    name: "Farm Purchase Report",
    priceLabel: "Quoted",
    priceNote: "on WhatsApp",
    forWho: "Anyone buying a farm who wants to check it before paying.",
    points: [
      "Confirms the farm's location on the ground",
      "Measured boundary and true size",
      "Access route from the main road",
      "Rivers, streams and site notes",
      "Written report you can share",
    ],
    whatsappMessage: "Hello Ntangi Technologies, I'm buying a farm and would like a Farm Purchase Report. The farm is in: ",
  },
  {
    id: "cooperative",
    name: "Cooperative & Group Mapping",
    priceLabel: "Group discounts",
    priceNote: "for 5 or more farms",
    forWho: "Cooperatives, farmer groups and outgrower schemes.",
    points: [
      "Individual Farm Map for every member",
      "Discount when 5 or more farms in one area book together",
      "Progress map of the whole block as we work",
      "A register of farms, owners and hectares",
      "One field trip and one booking for the group",
    ],
    whatsappMessage: "Hello Ntangi Technologies, I'd like group farm mapping for our cooperative. Number of farms and location: ",
  },
];

export const farmMapExtras = [
  {
    name: "Title Assist",
    price: "Quoted",
    note: "Mapped your farm? We handle the process from council recommendation to your title deed.",
  },
  {
    name: "Crop health monitoring",
    price: "Quoted",
    note: "Satellite health maps of your fields through the growing season. No visits needed.",
  },
  {
    name: "Large farms and blocks",
    price: "Quoted",
    note: "Farms over 100 ha and family blocks are priced after we see the plan or location.",
  },
];

export const farmMapSteps = [
  {
    title: "Ask for a quote on WhatsApp",
    description: "Tell us where the farm is and roughly how big it is. We send your price the same day.",
  },
  {
    title: "Pay a 50% deposit",
    description: "The deposit confirms your field date. The client covers transport to the site.",
  },
  {
    title: "We map the farm",
    description: "Our team locates and walks the boundary with a GNSS receiver and places beacons with you.",
  },
  {
    title: "Receive your Farm Map",
    description: "Your Farm Map, report and digital files are handed over when the balance is paid.",
  },
];

export const farmMapFaqs = [
  {
    q: "How much does it cost?",
    a: `Farm maps start from ${farmMapFromPrice}. The final price depends on the size and location of the farm, so send us the details on WhatsApp and we'll quote you the same day. Groups of 5 or more farms in one area get a discount.`,
  },
  {
    q: "Can you help me get a title deed?",
    a: "Yes. A Farm Map is the first step. Our Title Assist service then handles the process to your title deed: the council recommendation, the application to the Commissioner of Lands, the registered survey and the paperwork that follows.",
  },
  {
    q: "What if my beacons are missing?",
    a: "Many are. We locate your boundary from the approved layout plan, walk it with you, and place new beacons where old ones have washed away.",
  },
  {
    q: "Do I need to be at the farm?",
    a: "You, or someone who knows the boundary, should be present on the mapping day to confirm the boundary with us.",
  },
  {
    q: "Where do you work?",
    a: "We are based in Lusaka and travel to farms across Zambia. We have mapped in Mkushi and are planning trips north to Mpika and Kasama. Groups in one area get us there faster.",
  },
  {
    q: "Can you map during the rains?",
    a: "Fieldwork is best from April to early November, when farm roads are open. Book now with a deposit to hold a dry-season slot. Satellite crop monitoring and Title Assist paperwork run all year.",
  },
];
