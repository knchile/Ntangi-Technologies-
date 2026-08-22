export type CaseStudy = {
  slug: string;
  client: string;
  category: string;
  year?: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  result?: string;
};

// Real, verified project work goes here. We do not fabricate client names,
// results or screenshots — entries are added only once confirmed.
export const projects: CaseStudy[] = [];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
