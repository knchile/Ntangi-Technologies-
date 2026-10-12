import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

/**
 * Delivers a website lead (quote request or contact message) to Ntangi.
 *
 * Two channels, either or both can be switched on with environment
 * variables in Vercel (Project → Settings → Environment Variables):
 *
 * - MAKE_LEADS_WEBHOOK_URL: a Make.com custom webhook. Make saves the lead to
 *   the leads Google Sheet and emails it to sales@ntangitech.com.
 * - RESEND_API_KEY (+ optional CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL): sends
 *   the lead by email through Resend.
 *
 * The lead counts as delivered if any configured channel accepts it. With
 * nothing configured, it is written to the server log so it isn't silently
 * dropped, but no one is notified.
 */
export async function sendNotificationEmail({
  subject,
  text,
  replyTo,
  fields,
}: {
  subject: string;
  text: string;
  replyTo?: string;
  /** Structured copy of the form, sent to Make so it can fill sheet columns. */
  fields?: Record<string, string | undefined>;
}) {
  const webhook = process.env.MAKE_LEADS_WEBHOOK_URL;
  const apiKey = process.env.RESEND_API_KEY;

  if (!webhook && !apiKey) {
    console.warn(`[leads] No delivery channel configured — logging submission instead.\nSubject: ${subject}\n${text}`);
    return { delivered: false as const };
  }

  const attempts: Promise<unknown>[] = [];

  if (webhook) {
    attempts.push(
      fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          text,
          replyTo: replyTo ?? "",
          receivedAt: new Date().toISOString(),
          ...fields,
        }),
      }).then((res) => {
        if (!res.ok) throw new Error(`Make webhook responded ${res.status}`);
      })
    );
  }

  if (apiKey) {
    const resend = new Resend(apiKey);
    attempts.push(
      resend.emails
        .send({
          from: process.env.CONTACT_FROM_EMAIL || "Ntangi Technologies <notifications@ntangitech.com>",
          to: process.env.CONTACT_TO_EMAIL || siteConfig.contact.email,
          subject,
          text,
          replyTo,
        })
        .then((r) => {
          if (r.error) throw new Error(r.error.message);
        })
    );
  }

  const results = await Promise.allSettled(attempts);
  const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failures.forEach((f) => console.error("[leads] delivery channel failed", f.reason));
  if (failures.length === results.length) {
    // Keep the details in the log so the lead can still be recovered.
    console.error(`[leads] All channels failed for:\nSubject: ${subject}\n${text}`);
    throw new Error("Lead delivery failed on every channel");
  }

  return { delivered: true as const };
}
