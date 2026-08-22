import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const covers = [
  "from-green-700 via-green-600 to-gold-500",
  "from-ink-900 via-ink-800 to-green-700",
  "from-gold-600 via-gold-500 to-green-600",
];

export function ProjectCard({ project, featured = false }: { project: CaseStudy; featured?: boolean }) {
  const cover = covers[Math.abs(hash(project.slug)) % covers.length];
  const initials = project.client
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-ink-200 transition-all hover:-translate-y-0.5 hover:shadow-card-hover",
        featured && "lg:col-span-2 lg:row-span-1 lg:flex-row"
      )}
    >
      <div
        className={cn(
          "relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br p-8",
          cover,
          featured && "lg:aspect-auto lg:w-2/5"
        )}
      >
        <span className="font-display text-5xl font-semibold text-white/25">{initials}</span>
        <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center p-6">
        {project.year && <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">{project.year}</p>}
        <h3 className="mt-1 font-display text-lg font-semibold text-ink-900">{project.client}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-600">{project.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-green-700">
          Read the case study
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return h;
}
