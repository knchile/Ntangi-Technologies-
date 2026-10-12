import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { sendNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body === "object" && body !== null && "website" in body && (body as Record<string, unknown>).website) {
    // Honeypot field was filled — silently accept without sending, likely a bot.
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again.", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { name, email, phone, reason, message } = parsed.data;

  try {
    await sendNotificationEmail({
      subject: `New website enquiry — ${reason}`,
      replyTo: email,
      fields: { form: "Contact message", name, email, phone: phone || "", need: reason, description: message },
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        `Reason: ${reason}`,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });
  } catch (err) {
    console.error("[api/contact] failed to send notification", err);
    return NextResponse.json({ error: "Something went wrong sending your message. Please try again or email us directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
