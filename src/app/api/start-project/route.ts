import { NextResponse } from "next/server";
import { projectSchema } from "@/lib/validation";
import { sendNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body === "object" && body !== null && "website" in body && (body as Record<string, unknown>).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and try again.", issues: parsed.error.flatten() }, { status: 400 });
  }

  const { name, company, email, phone, need, description, budget, timeline } = parsed.data;

  try {
    await sendNotificationEmail({
      subject: `New project enquiry — ${company} (${need})`,
      replyTo: email,
      fields: { form: "Quote request", name, company, email, phone, need, budget, timeline, description },
      text: [
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `What they need: ${need}`,
        `Budget range: ${budget}`,
        `Timeline: ${timeline}`,
        "",
        "Project description:",
        description,
      ].join("\n"),
    });
  } catch (err) {
    console.error("[api/start-project] failed to send notification", err);
    return NextResponse.json({ error: "Something went wrong sending your request. Please try again or email us directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
