"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { Field, inputClass } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";

const reasons: ContactInput["reason"][] = ["General enquiry", "Support", "Partnership", "Careers", "Other"];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { reason: "General enquiry" },
  });

  const onSubmit: SubmitHandler<ContactInput> = async (data, event) => {
    setStatus("idle");
    const formEl = event?.target as HTMLFormElement | undefined;
    const website = formEl ? new FormData(formEl).get("website") : "";
    try {
      const res = await fetch("/api/contact", {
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
      <div className="flex flex-col items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-8">
        <CheckCircle2 className="h-8 w-8 text-green-700" />
        <h3 className="font-display text-lg font-semibold text-ink-900">Message sent</h3>
        <p className="text-sm text-ink-600">
          Thanks for reaching out. We reply within one business day, or chat to us now on WhatsApp.
        </p>
        <Button href={whatsappLink()} target="_blank" rel="noopener noreferrer" size="sm">
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
        </Button>
        <Button variant="outline" size="sm" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* honeypot — real users never see or fill this */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" required error={errors.name?.message}>
          <input id="name" className={inputClass(!!errors.name)} placeholder="Your name" {...register("name")} />
        </Field>
        <Field label="Email" htmlFor="email" required error={errors.email?.message}>
          <input id="email" type="email" className={inputClass(!!errors.email)} placeholder="you@company.com" {...register("email")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone (optional)" htmlFor="phone" error={errors.phone?.message}>
          <input id="phone" className={inputClass(!!errors.phone)} placeholder="+260 ..." {...register("phone")} />
        </Field>
        <Field label="Reason for contacting us" htmlFor="reason" required error={errors.reason?.message}>
          <select id="reason" className={inputClass(!!errors.reason)} {...register("reason")}>
            {reasons.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" htmlFor="message" required error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          className={inputClass(!!errors.message)}
          placeholder="How can we help?"
          {...register("message")}
        />
      </Field>

      {status === "error" && (
        <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending your message. Please try again, or email us directly.
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Send Message
      </Button>
    </form>
  );
}
