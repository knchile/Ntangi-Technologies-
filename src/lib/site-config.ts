export const siteConfig = {
  name: "Ntangi Technologies",
  shortName: "Ntangi",
  tagline: "Technology that moves your business forward.",
  description:
    "Ntangi Technologies is a Zambian technology company that designs and builds websites, software, mobile apps and digital systems that help businesses, organisations and institutions operate better, serve customers and grow.",
  url: "https://www.ntangitech.com",
  locale: "en_ZM",
  country: "Zambia",

  contact: {
    email: "sales@ntangitech.com",
    phoneDisplay: "+260 97 440 3907",
    phoneE164: "+260974403907",
    whatsappHref: "https://wa.me/260974403907",
  },

  nav: {
    solutions: "Solutions",
    industries: "Industries",
    work: "Work",
    about: "About",
    contact: "Contact",
  },

  cta: {
    primary: "Start a Project",
    secondary: "Explore Our Solutions",
  },
} as const;

export type SiteConfig = typeof siteConfig;
