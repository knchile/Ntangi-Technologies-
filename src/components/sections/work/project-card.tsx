import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

/**
 * A case-study card. The top shows the project's real web address in a
 * browser frame (or its category when it has no public site), never a
 * made-up screenshot.
 */
export function ProjectCard({ project, className }: { project: CaseStudy; className?: string }) {
  const domain = project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <article className={cn("flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white", className)}>
      <div className="bg-forest-900 px-5 pb-0 pt-5">
        <div className="rounded-t-lg bg-forest-800 px-3 pt-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>
          <div className="mt-2.5 flex h-20 items-center justify-center rounded-t-md bg-white/[0.06] px-4">
            <p className="truncate font-display text-lg font-semibold text-white/90">{domain ?? project.category}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-gold-700">{project.category}</p>
        <h3 className="mt-1 font-display text-xl font-semibold text-ink-900">{project.client}</h3>
        <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-600">{project.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-green-700 hover:text-green-800"
          >
            Read the case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">: {project.client}</span>
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-ink-600 hover:text-ink-900"
            >
              Visit the site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
