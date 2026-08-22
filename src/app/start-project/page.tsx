import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ProjectForm } from "@/components/forms/project-form";
import { processSteps } from "@/lib/data/process";

const title = "Start a Project";
const description =
  "Tell Ntangi Technologies about the website, software, app or system you need built. We'll respond with next steps within one business day.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/start-project" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

const whatHappensNext = [
  "We review your submission and, if needed, ask a few clarifying questions.",
  "We come back with an honest read on scope, approach and rough cost.",
  "If it's a fit, we move into a short discovery conversation before any proposal.",
];

export default function StartProjectPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-green-700">Start a project</p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance text-ink-900 sm:text-5xl">
            Tell us what you&apos;re trying to build.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            The more context you give us, the faster and more useful our response will be. This isn&apos;t a
            binding commitment — it&apos;s the start of a conversation.
          </p>

          <div className="mt-10 rounded-xl border border-ink-200 bg-ink-50 p-6">
            <h2 className="font-display text-base font-semibold text-ink-900">What happens next</h2>
            <ul className="mt-4 space-y-3">
              {whatHappensNext.map((step) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-ink-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 hidden sm:block">
            <h2 className="font-display text-base font-semibold text-ink-900">Our full process</h2>
            <ol className="mt-4 space-y-2">
              {processSteps.map((s) => (
                <li key={s.number} className="flex items-baseline gap-3 text-sm text-ink-600">
                  <span className="font-display text-xs text-ink-500">{s.number}</span>
                  <span className="font-medium text-ink-800">{s.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-ink-200 p-6 sm:p-8">
            <ProjectForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
