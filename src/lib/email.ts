import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";

/**
 * Sends a notification email for a form submission.
 *
 * Requires the RESEND_API_KEY environment variable (server-side only —
 * never exposed to the client). Until it's configured, submissions are
 * still validated and logged server-side so nothing is silently lost,
 * but no email is actually delivered. Set RESEND_API_KEY (and optionally
 * CONTACT_TO_EMAIL) in your hosting provider's environment variables.
 */
export async function sendNotificationEmail({
  subject,
  text,
  replyTo,
}: {
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email;

  if (!apiKey) {
    console.warn(
      `[email] RESEND_API_KEY is not set — logging submission instead of sending.\nSubject: ${subject}\n${text}`
    );
    return { delivered: false as const };
  }

  const resend = new Resend(apiKey);
  const from = process.env.CONTACT_FROM_EMAIL || "Ntangi Technologies <notifications@ntangitech.com>";

  await resend.emails.send({
    from,
    to,
    subject,
    text,
    replyTo,
  });

  return { delivered: true as const };
}
