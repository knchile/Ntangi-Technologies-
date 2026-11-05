"use client";

import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { projectSchema, projectTypes, budgetRanges, timelines, farmmapServices, type ProjectInput } from "@/lib/validation";
import { Field, inputClass } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const FARMMAP_NEED = "FarmMap — GPS mapping, crop & mineral monitoring";

export function ProjectForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProjectInput>({
    resolver: zodResolver(projectSchema),
  });

  // Lets /farmmap's "Request a Quote" link (?need=farmmap) land here with the
  // right project type pre-selected. Read client-side only, after mount, so
  // this page can stay statically rendered rather than requiring a Suspense
  // boundary around useSearchParams.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("need") === "farmmap") {
      setValue("need", FARMMAP_NEED);
    }
  }, [setValue]);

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
          We review every project request personally. Expect to hear from us within one business day with
          next steps — or a few clarifying questions if we need them.
        </p>
        <Button variant="outline" size="sm" onClick={() => setStatus("idle")}>
          Submit another project
        </Button>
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

      <div className="rounded-lg border border-ink-200 bg-ink-50 p-4 sm:p-5">
        <p className="mb-4 text-sm font-semibold text-ink-800">
          Enquiring about FarmMap? Tell us a bit more — otherwise leave these blank.
        </p>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Service" htmlFor="service" error={errors.service?.message}>
            <select id="service" className={inputClass(!!errors.service)} defaultValue="" {...register("service")}>
              <option value="">Not applicable</option>
              {farmmapServices.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
          <Field label="District / Location" htmlFor="location" error={errors.location?.message}>
            <input id="location" className={inputClass(!!errors.location)} placeholder="e.g. Mkushi" {...register("location")} />
          </Field>
          <Field label="Farm or licence size (ha)" htmlFor="farmSize" error={errors.farmSize?.message}>
            <input id="farmSize" className={inputClass(!!errors.farmSize)} placeholder="e.g. 15 ha" {...register("farmSize")} />
          </Field>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Project size" htmlFor="budget" required error={errors.budget?.message}>
          <select id="budget" className={inputClass(!!errors.budget)} defaultValue="" {...register("budget")}>
            <option value="" disabled>
              Select a size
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
        Submit Project Request
      </Button>
    </form>
  );
}
