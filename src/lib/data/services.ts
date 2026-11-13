export type ServiceCategory =
  | "Digital Products"
  | "Business Systems"
  | "Digital Transformation"
  | "Media Technology"
  | "Learning Technology"
  | "Technology Consulting"
  | "Land & Farm Mapping"
  | "Remote Sensing & Environment";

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
    description: "GPS mapping of farm boundaries, beacons and Farm Maps for owners, buyers and cooperatives, and help taking your farm to a title deed.",
    featuredOnHome: true,
  },
  {
    name: "Remote Sensing & Environment",
    description: "Satellite and GIS mapping for farms, mining licence areas and project sites: crop health, ground conditions and environmental baselines.",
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
    name: "FarmMap GPS Farm Mapping",
    headline: "GPS farm mapping: know exactly where your farm ends",
    dek: "We locate your boundary from the approved layout plan, walk it with a GNSS receiver, place beacons with you and hand you a professional Farm Map. Farm maps from K3,500.",
    problems: [
      "Your farm has never been properly measured",
      "Your beacons have washed away and the boundary is in dispute",
      "You're buying a farm and want to check it before you pay",
    ],
    deliverables: [
      { title: "Farm Map", description: "Boundary, beacons, true hectares, an A3 Farm Map and phone map files." },
      { title: "Farm Purchase Report", description: "Location check, measured boundary and access route for buyers." },
      { title: "Cooperative mapping", description: "Group discounts, member maps and a register of farms." },
    ],
    goodFor: ["Farm owners", "Farm buyers", "Cooperatives", "Outgrower schemes"],
    relatedSlugs: ["title-assist", "remote-sensing"],
    href: "/farm-mapping",
  },
  {
    slug: "title-assist",
    category: "Land & Farm Mapping",
    name: "Title Assist",
    headline: "From Farm Map to title deed, without the trips to Lusaka",
    dek: "Mapped your farm? Title Assist handles the process to your certificate of title: the council recommendation, the application to the Commissioner of Lands, the registered survey and the paperwork that follows.",
    problems: [
      "You have farmed the land for years but have no title deed",
      "You don't know where to start, or which office comes next",
      "A bank or buyer wants a title deed before they deal with you",
      "Your cooperative's members all need titles and nobody is coordinating it",
    ],
    deliverables: [
      { title: "Document preparation", description: "Your application pack prepared and checked before it goes in." },
      { title: "Council recommendation", description: "We take your application through the local council." },
      { title: "Lands application and follow-up", description: "Submission to the Commissioner of Lands and follow-up until your offer arrives." },
      { title: "Registered survey", description: "The survey and survey diagrams the Ministry requires, built on your Farm Map." },
      { title: "Lease and title collection", description: "We guide you through signing the lease and collecting your certificate of title." },
    ],
    goodFor: ["Mapped farm owners", "Cooperatives", "Farm buyers", "Families settling land"],
    relatedSlugs: ["farm-mapping", "environmental-services"],
  },
  {
    slug: "remote-sensing",
    category: "Remote Sensing & Environment",
    name: "Remote Sensing & GIS Mapping",
    headline: "See your land from space before you spend on the ground",
    dek: "We use satellite imagery and GIS to map crop health on farms and ground conditions on mining and exploration licence areas, delivered as clear maps, reports and GIS files.",
    problems: [
      "Part of your crop is failing and you can't tell where or why until it's too late",
      "You hold a mining or exploration licence but have never seen a proper map of the ground",
      "You need to plan roads, camps or pits without driving every kilometre first",
      "A lender, partner or regulator wants maps of your land or licence area",
    ],
    deliverables: [
      { title: "Crop health monitoring", description: "Satellite health maps of each field through the growing season, showing where crops are struggling." },
      { title: "Licence area mapping", description: "Geology indicators, access roads, water and land cover across your whole mining or exploration licence." },
      { title: "Land cover and change maps", description: "How your land has changed over the years: clearing, settlement, water and vegetation." },
      { title: "GIS files and reports", description: "Maps you can print, plus files your geologist, agronomist or consultant can open." },
    ],
    goodFor: ["Commercial farmers", "Mining licence holders", "Exploration companies", "Agribusiness & lenders"],
    relatedSlugs: ["environmental-services", "farm-mapping"],
  },
  {
    slug: "environmental-services",
    category: "Remote Sensing & Environment",
    name: "Environmental Mapping & Compliance",
    headline: "Environmental baselines and maps for projects that must answer to ZEMA",
    dek: "Mining, agriculture and construction projects need to know their site before they build. We map the environmental baseline of your site: land cover, water, wetlands and sensitive areas, ready for your environmental assessment.",
    problems: [
      "Your mining or farm project needs an environmental assessment and you don't know where to start",
      "Your consultant needs maps of the site, its water and its vegetation",
      "You want to know the sensitive areas on your land before you clear or dig",
    ],
    deliverables: [
      { title: "Environmental baseline maps", description: "Land cover, vegetation, rivers, wetlands and slopes across your site." },
      { title: "Site sensitivity mapping", description: "Water bodies, wetlands and buffer zones to avoid, mapped before work starts." },
      { title: "Land and water use planning", description: "Practical layouts for farms and project sites that protect water and soil." },
      { title: "Environmental Project Briefs (coming soon)", description: "We are completing our registration with ZEMA to prepare project briefs directly. Ask us to add you to the list." },
    ],
    goodFor: ["Small-scale mining", "Large farms", "Developers", "Cooperatives"],
    relatedSlugs: ["remote-sensing", "title-assist"],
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
