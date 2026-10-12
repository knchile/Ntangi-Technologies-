"use client";

import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { projectSchema, projectTypes, budgetRanges, timelines, type ProjectInput } from "@/lib/validation";
import { Field, inputClass } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";

export function ProjectForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [sent, setSent] = useState<ProjectInput | null>(null);

  const sentWhatsApp = sent
    ? whatsappLink(
        `Hello Ntangi Technologies, I've just sent a quote request on your website.\nName: ${sent.name}\nCompany: ${sent.company}\nI need: ${sent.need}\nBudget: ${sent.budget}\nTimeline: ${sent.timeline}\n\n${sent.description}`
      )
    : null;

  // After a successful request, take the visitor into WhatsApp with their
  // details typed in, so the conversation starts straight away. The button
  // on the thank-you screen stays as a fallback if this is blocked.
  useEffect(() => {
    if (status !== "success" || !sentWhatsApp) return;
    const timer = window.setTimeout(() => window.location.assign(sentWhatsApp), 1500);
    return () => window.clearTimeout(timer);
  }, [status, sentWhatsApp]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
  });

  const onSubmit: SubmitHandler<ProjectInput> = async (data, event) => {
    setStatus("idle");
    const formEl = event?.target as HTMLFormElement | undefined;
    const website = formEl ? new FormData(formEl).get("website") : "";
    try {
      const res = await fetch("/api/start-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website }),
      });
      if (!res.ok) throw new Error("failed");
      setSent(data);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-8 sm:p-10">
        <CheckCircle2 className="h-9 w-9 text-green-700" />
        <h3 className="font-display text-xl font-semibold text-ink-900">Thanks — we&apos;ve got it.</h3>
        <p className="text-sm leading-relaxed text-ink-600">
          Opening WhatsApp so you can send us the same details and get a faster answer. If it doesn&apos;t open,
          tap the button below. We&apos;ll also reply within one business day.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          {sentWhatsApp && (
            <Button
              href={sentWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send on WhatsApp too
            </Button>
          )}
          <Button variant="outline" onClick={() => setStatus("idle")}>
            Send another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" required error={errors.name?.message}>
          <input id="name" className={inputClass(!!errors.name)} placeholder="Your name" {...register("name")} />
        </Field>
        <Field label="Company / organisation" htmlFor="company" required error={errors.company?.message}>
          <input id="company" className={inputClass(!!errors.company)} placeholder="Your company" {...register("company")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="email" required error={errors.email?.message}>
          <input id="email" type="email" className={inputClass(!!errors.email)} placeholder="you@company.com" {...register("email")} />
        </Field>
        <Field label="Phone / WhatsApp" htmlFor="phone" required error={errors.phone?.message}>
          <input id="phone" className={inputClass(!!errors.phone)} placeholder="+260 ..." {...register("phone")} />
        </Field>
      </div>

      <Field label="What do you need?" htmlFor="need" required error={errors.need?.message}>
        <select id="need" className={inputClass(!!errors.need)} defaultValue="" {...register("need")}>
          <option value="" disabled>
            Select a project type
          </option>
          {projectTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Tell us about the project" htmlFor="description" required error={errors.description?.message} hint="What problem are you trying to solve? Who is it for? Any existing systems we should know about?">
        <textarea
          id="description"
          rows={6}
          className={inputClass(!!errors.description)}
          placeholder="Describe what you're trying to build or fix..."
          {...register("description")}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Budget range" htmlFor="budget" required error={errors.budget?.message}>
          <select id="budget" className={inputClass(!!errors.budget)} defaultValue="" {...register("budget")}>
            <option value="" disabled>
              Select a range
            </option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Desired timeline" htmlFor="timeline" required error={errors.timeline?.message}>
          <select id="timeline" className={inputClass(!!errors.timeline)} defaultValue="" {...register("timeline")}>
            <option value="" disabled>
              Select a timeline
            </option>
            {timelines.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending your request. Please try again, or email us directly at{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold underline">
            {siteConfig.contact.email}
          </a>
          .
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Send my quote request
      </Button>
    </form>
  );
}
