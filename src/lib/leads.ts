import type { ProjectInput } from "@/lib/validation";
import { sendNotificationEmail } from "@/lib/email";

/**
 * Delivers a "Start a Project" lead to the Make.com scenario
 * ("ntangitech.com leads → Google Sheet + email", webhook id 3884390),
 * which writes a row to the Ntangi Website Leads Google Sheet and emails
 * sales@ntangitech.com. Falls back to the Resend notification email (the
 * previous delivery path) if the webhook call fails or isn't configured,
 * so a submission is never silently lost either way.
 *
 * The Make scenario's Google Sheets module and email template map these
 * exact keys — see README "Lead delivery" before renaming any of them:
 *   form, name, company, phone, email, need, budget, timeline,
 *   description, subject, service, location, farmSize
 */
export async function deliverProjectLead(data: ProjectInput): Promise<{ delivered: boolean }> {
  const webhookUrl = process.env.MAKE_LEADS_WEBHOOK_URL || "https://hook.eu1.make.com/6ip4mpo46lya8z6vyjs4rq7ljp2g6d58";

  const payload = {
    form: "Start a Project",
    name: data.name,
    company: data.company,
    phone: data.phone,
    email: data.email,
    need: data.need,
    budget: data.budget,
    timeline: data.timeline,
    description: data.description,
    subject: `New lead — ${data.company} (${data.need})`,
    service: data.service || "",
    location: data.location || "",
    farmSize: data.farmSize || "",
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Make webhook responded ${res.status}`);
    return { delivered: true };
  } catch (err) {
    console.error("[leads] Make webhook delivery failed, falling back to email", err);
  }

  // Fallback: the original Resend-based notification, so the lead still
  // reaches sales@ntangitech.com even if the webhook is down.
  await sendNotificationEmail({
    subject: payload.subject,
    replyTo: data.email,
    text: [
      `Name: ${data.name}`,
      `Company: ${data.company}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `What they need: ${data.need}`,
      data.service ? `FarmMap service: ${data.service}` : null,
      data.location ? `Location: ${data.location}` : null,
      data.farmSize ? `Farm/licence size: ${data.farmSize}` : null,
      `Project size: ${data.budget}`,
      `Timeline: ${data.timeline}`,
      "",
      "Project description:",
      data.description,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  return { delivered: true };
}
