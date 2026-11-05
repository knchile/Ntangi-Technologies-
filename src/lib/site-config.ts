export const siteConfig = {
  name: "Ntangi Technologies",
  shortName: "Ntangi",
  tagline: "Websites, apps and systems that win you customers.",
  description:
    "Ntangi Technologies is a Zambian technology company that designs and builds websites, software, mobile apps and digital systems for businesses and institutions, and runs its own platforms for online learning, event ticketing, and GPS farm mapping and satellite remote sensing.",
  url: "https://www.ntangitech.com",
  locale: "en_ZM",
  country: "Zambia",

  contact: {
    email: "sales@ntangitech.com",
    phoneDisplay: "+260 97 440 3007",
    phoneE164: "+260974403007",
    whatsappHref: "https://wa.me/260974403007",
  },

  nav: {
    solutions: "Solutions",
    industries: "Industries",
    work: "Work",
    about: "About",
    contact: "Contact",
  },

  cta: {
    primary: "Get a free quote",
    secondary: "Explore Our Solutions",
  },
} as const;

export type SiteConfig = typeof siteConfig;
