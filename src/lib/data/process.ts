export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "We start by understanding your business, not your feature list — how you operate today, where it breaks down, and what actually needs to change.",
  },
  {
    number: "02",
    title: "Plan",
    description: "We define the solution: the features, the technology, the timeline and the cost — so you know exactly what you're getting before we build anything.",
  },
  {
    number: "03",
    title: "Build",
    description: "We design and develop the solution in stages, with regular check-ins so you're never waiting in the dark for a big reveal.",
  },
  {
    number: "04",
    title: "Launch",
    description: "We test, deploy and get your team using the system properly — data migrated, staff onboarded, issues caught before your customers see them.",
  },
  {
    number: "05",
    title: "Grow",
    description: "We stay on as your technology partner — support, improvements and the next system your business needs as it grows.",
  },
];
