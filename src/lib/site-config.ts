export const siteConfig = {
  name: "Ntangi Technologies",
  shortName: "Ntangi",
  tagline: "Websites, apps and systems that win you customers.",
  description:
    "Ntangi Technologies is a Zambian company providing environmental services, GPS land mapping, satellite remote sensing and digital systems: environmental assessments, water and air quality monitoring, waste management and remediation, farm mapping, websites, apps and business systems.",
  url: "https://www.ntangitech.com",
  locale: "en_ZM",
  country: "Zambia",

  contact: {
    email: "sales@ntangitech.com",
    phoneDisplay: "+260 97 440 3007",
    phoneE164: "+260974403007",
    whatsappHref: "https://wa.me/260974403007",
    address: "Ibex Hub 88 Complex, Main Street, Ibex, Lusaka, Zambia",
  },

  registration: {
    businessNumber: "320261061277",
    registeredBy: "PACRA",
    registeredOn: "8 January 2026",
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
