/**
 * The Ntangi family: Ntangi Technologies is the parent company; everything
 * else is a division or platform under it. Used by the navbar, home page,
 * footer and About page so the structure is described the same way everywhere.
 */

export type FamilyMember = {
  id: "solutions" | "ntangiversity" | "zedtix" | "farmmap";
  name: string;
  role: string;
  description: string;
  href: string;
  external: boolean;
  linkLabel: string;
};

export const family: FamilyMember[] = [
  {
    id: "solutions",
    name: "Websites & Software",
    role: "Built for your business",
    description:
      "Websites, mobile apps, business systems and custom software built for Zambian businesses and institutions.",
    href: "/services",
    external: false,
    linkLabel: "See our services",
  },
  {
    id: "ntangiversity",
    name: "Ntangiversity",
    role: "Online learning",
    description: "Practical courses in AI, digital skills, web development and business, paid for with mobile money.",
    href: "https://www.ntangiversity.com",
    external: true,
    linkLabel: "ntangiversity.com",
  },
  {
    id: "zedtix",
    name: "ZedTix",
    role: "Event ticketing",
    description: "Sell event tickets online with mobile payments and QR-code tickets checked at the door.",
    href: "https://zedtix.com",
    external: true,
    linkLabel: "zedtix.com",
  },
  {
    id: "farmmap",
    name: "FarmMap",
    role: "GPS farm mapping",
    description: "Farm boundaries located, walked and beaconed, with a professional Farm Map. Plus satellite crop monitoring and Title Assist.",
    href: "/farm-mapping",
    external: false,
    linkLabel: "Farm maps from K3,500",
  },
];
