export type ServiceCategory =
  | "Digital Products"
  | "Business Systems"
  | "Digital Transformation"
  | "Media Technology"
  | "Learning Technology"
  | "Technology Consulting"
  | "Land & Farm Mapping";

export type Service = {
  slug: string;
  category: ServiceCategory;
  name: string;
  headline: string;
  dek: string;
  problems: string[];
  deliverables: { title: string; description: string }[];
  goodFor: string[];
  relatedSlugs: string[];
  /** Set when the service has its own landing page instead of /services/[slug]. */
  href?: string;
};

export const categories: { name: ServiceCategory; description: string; featuredOnHome?: boolean }[] = [
  {
    name: "Digital Products",
    description: "Websites, web applications and mobile apps that represent your business well and work for customers.",
  },
  {
    name: "Business Systems",
    description: "Management systems that replace manual processes with a single, reliable way of working.",
  },
  {
    name: "Digital Transformation",
    description: "Helping organisations move from paper and spreadsheets to systems built for how they operate.",
  },
  {
    name: "Media Technology",
    description: "Streaming, radio and media platforms for stations and content companies.",
  },
  {
    name: "Learning Technology",
    description: "Learning platforms for schools, training providers and institutions.",
  },
  {
    name: "Technology Consulting",
    description: "Independent advice on what to build, buy or fix before you spend a cent.",
  },
  {
    name: "Land & Farm Mapping",
    description: "GPS mapping of farm boundaries and true hectares for owners, buyers and cooperatives.",
    featuredOnHome: true,
  },
];

export const services: Service[] = [
  {
    slug: "web-development",
    category: "Digital Products",
    name: "Websites & Web Platforms",
    headline: "Websites and web platforms built to bring in business",
    dek: "We design and build fast, credible websites and web applications — from company websites to customer portals and booking platforms — built to turn visitors into enquiries.",
    problems: [
      "Your website looks outdated or doesn't reflect how serious your business is",
      "It's slow, hard to update, or was built years ago on an old platform",
      "Visitors can't easily find what they need or reach you",
      "You have no way to take bookings, payments or enquiries online",
    ],
    deliverables: [
      { title: "Marketing & company websites", description: "Built to explain what you do and generate enquiries, not just look good." },
      { title: "Customer & booking portals", description: "Let customers book, order or manage their account without calling you." },
      { title: "E-commerce & online ordering", description: "Sell products or services online with a checkout that actually works." },
      { title: "Web applications", description: "Logins, dashboards and admin tools for internal or customer-facing use." },
      { title: "Hosting, updates & support", description: "We keep it running, secure and up to date after launch." },
    ],
    goodFor: ["SMEs & retailers", "Hotels & restaurants", "Professional firms", "NGOs & institutions"],
    relatedSlugs: ["software-development", "digital-transformation"],
  },
  {
    slug: "software-development",
    category: "Digital Products",
    name: "Custom Software",
    headline: "Custom software for problems off-the-shelf tools can't solve",
    dek: "When a generic tool doesn't fit how your business actually works, we design and build custom software around your real processes.",
    problems: [
      "You're running the business through spreadsheets, notebooks or WhatsApp",
      "Off-the-shelf software is either too generic or too expensive for what you need",
      "Different tools don't talk to each other, so staff re-enter the same data twice",
      "Your process is specific to your business or sector and no template fits it",
    ],
    deliverables: [
      { title: "Custom business applications", description: "Software built around your actual workflow, not a generic template." },
      { title: "Internal dashboards & admin tools", description: "Give your team one place to see and manage what matters." },
      { title: "Workflow & process automation", description: "Remove repetitive manual steps from how work gets done." },
      { title: "System integrations & APIs", description: "Get your existing tools sharing data instead of working in silos." },
    ],
    goodFor: ["Businesses with unique processes", "Growing operations", "Multi-branch organisations"],
    relatedSlugs: ["business-systems", "technology-consulting"],
  },
  {
    slug: "mobile-app-development",
    category: "Digital Products",
    name: "Mobile Apps",
    headline: "Mobile apps that put your business in your customers' pockets",
    dek: "We design and build Android and iOS apps for customers, staff and field teams — built for how people actually use their phones.",
    problems: [
      "Customers expect to order, book or manage their account from their phone",
      "Your field or delivery staff are working from paperwork, not a system",
      "You want a direct channel to customers that isn't dependent on social media",
    ],
    deliverables: [
      { title: "Customer-facing apps", description: "Ordering, booking, loyalty and account management, built for daily use." },
      { title: "Staff & field-service apps", description: "Simple tools for delivery, sales or field teams to work from their phone." },
      { title: "Cross-platform builds", description: "One codebase, built and published for both Android and iOS." },
      { title: "App store publishing & updates", description: "We handle listing, releases and ongoing updates." },
    ],
    goodFor: ["Retailers", "Service businesses", "Delivery & logistics", "Membership organisations"],
    relatedSlugs: ["web-development", "business-systems"],
  },
  {
    slug: "business-systems",
    category: "Business Systems",
    name: "Business Management Systems",
    headline: "Management systems built around how your business actually runs",
    dek: "From payroll and hotel operations to loan books and staff records, we build systems that replace manual processes with a single, reliable source of truth.",
    problems: [
      "Payroll, leave and staff records are managed manually",
      "Bookings, rooms and billing are tracked in separate spreadsheets",
      "Loan applications, repayments and client records are hard to follow up on",
      "Reporting takes days because information is scattered across departments",
    ],
    deliverables: [
      { title: "Payroll systems", description: "Payslips, statutory deductions and staff records handled correctly and on time." },
      { title: "Hotel management systems", description: "Bookings, rooms, billing and front-desk operations in one system." },
      { title: "Loan management systems", description: "Applications, approvals, repayments and client records, tracked end to end." },
      { title: "HR & staff management", description: "Leave, attendance and employee records without the paperwork." },
      { title: "Custom enterprise systems", description: "Built for the specific way your sector or organisation operates." },
    ],
    goodFor: ["Hotels & lodges", "Microfinance & lending", "HR teams", "Multi-branch businesses"],
    relatedSlugs: ["software-development", "digital-transformation"],
  },
  {
    slug: "digital-transformation",
    category: "Digital Transformation",
    name: "Digital Transformation",
    headline: "Move your organisation from manual processes to digital systems",
    dek: "We help organisations that are ready to stop running on paper, spreadsheets and disconnected tools — and start operating on systems built for how they actually work.",
    problems: [
      "Processes depend on a paper trail or one person's memory",
      "Information is duplicated across spreadsheets, notebooks and group chats",
      "Leadership doesn't have visibility into what's actually happening day to day",
      "A previous attempt at 'going digital' stalled or was never fully adopted",
    ],
    deliverables: [
      { title: "Process audit & roadmap", description: "We map how work actually happens and where digital systems will help most." },
      { title: "System design & implementation", description: "The right systems, chosen and built for your organisation, not a generic package." },
      { title: "Data migration", description: "Moving existing records out of paper and spreadsheets, without losing history." },
      { title: "Onboarding & adoption support", description: "Training and support so the system actually gets used, not abandoned." },
    ],
    goodFor: ["NGOs & institutions", "Growing SMEs", "Organisations modernising operations"],
    relatedSlugs: ["business-systems", "technology-consulting"],
  },
  {
    slug: "media-solutions",
    category: "Media Technology",
    name: "Media Technology",
    headline: "Technology for radio, streaming and digital media",
    dek: "We build online radio, streaming and media platforms for stations and media companies that want a direct digital presence.",
    problems: [
      "Your station has no way for listeners to tune in online",
      "You want a branded app or website, not just a generic streaming link",
      "Managing schedules, shows and on-demand content is a manual process",
    ],
    deliverables: [
      { title: "Online radio streaming", description: "A reliable stream your listeners can access from your own website or app." },
      { title: "Station websites & listener apps", description: "A branded home for your station, schedule and shows." },
      { title: "Show schedules & on-demand content", description: "Let listeners catch up on shows they missed." },
      { title: "Podcast & media publishing tools", description: "Publish and manage audio content without technical overhead." },
    ],
    goodFor: ["Radio stations", "Podcasts", "Digital media companies", "Content creators"],
    relatedSlugs: ["mobile-app-development", "web-development"],
  },
  {
    slug: "learning-solutions",
    category: "Learning Technology",
    name: "Learning Platforms",
    headline: "Learning management systems for training that scales",
    dek: "We build learning platforms for schools, training organisations and institutions to deliver, track and manage courses online.",
    problems: [
      "Training is delivered in person only, which limits how many people you can reach",
      "There's no reliable way to track learner progress or issue certificates",
      "Course materials are scattered across email threads and shared folders",
    ],
    deliverables: [
      { title: "Learning management systems", description: "A proper LMS for courses, cohorts and learner management." },
      { title: "Online course platforms", description: "Deliver structured courses with video, materials and assessments." },
      { title: "Student & learner portals", description: "One place for learners to access content and track their progress." },
      { title: "Assessments & certification", description: "Quizzes, grading and certificates issued automatically." },
    ],
    goodFor: ["Schools", "Training organisations", "Institutions", "Professional bodies"],
    relatedSlugs: ["software-development", "digital-transformation"],
  },
  {
    slug: "technology-consulting",
    category: "Technology Consulting",
    name: "Technology Consulting",
    headline: "Figure out what technology your business actually needs",
    dek: "Before we build anything, we help you get clear on the right solution — so you invest in technology that fits your business, not just what's trending.",
    problems: [
      "You know something needs to change but aren't sure what to build",
      "A past project didn't deliver what was promised",
      "You need an independent view on your systems, vendors or technology plan",
    ],
    deliverables: [
      { title: "Technology needs assessment", description: "A clear, honest read on what your business actually needs — and what it doesn't." },
      { title: "System architecture & planning", description: "The technical plan behind a project, before development starts." },
      { title: "Vendor & platform evaluation", description: "Independent input on tools, platforms or vendors you're considering." },
      { title: "Digital strategy roadmaps", description: "A practical, phased plan for where to invest in technology next." },
    ],
    goodFor: ["Leadership teams", "Organisations planning a digital project", "Boards & institutions"],
    relatedSlugs: ["digital-transformation", "business-systems"],
  },
  {
    slug: "farm-mapping",
    category: "Land & Farm Mapping",
    name: "FarmMap GPS Mapping & Remote Sensing",
    headline: "Know your land, from the ground and from space",
    dek: "GPS farm boundary mapping, group mapping for cooperatives, satellite crop health monitoring and mineral exploration remote sensing across Zambia.",
    problems: [
      "Your beacons are gone and the boundary is uncertain",
      "Part of your field is under-performing and you can't see why",
      "You hold a mining licence and need targets before you sample",
    ],
    deliverables: [
      { title: "Farm Boundary Mapping", description: "Boundary, true hectares and a professional drawn farm plan." },
      { title: "Crop Health Monitoring", description: "Satellite crop health maps through the growing season." },
      { title: "Mineral Exploration Remote Sensing", description: "Alteration, structure and rock-type maps with ranked targets." },
    ],
    goodFor: ["Farm owners", "Cooperatives", "Farm buyers", "Mining licence holders"],
    relatedSlugs: [],
    href: "/farm-mapping",
  },
];

export function serviceHref(service: Pick<Service, "slug" | "href">) {
  return service.href ?? `/services/${service.slug}`;
}

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory) {
  return services.filter((s) => s.category === category);
}
