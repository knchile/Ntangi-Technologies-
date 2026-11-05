import { NextResponse } from "next/server";
import { projectSchema } from "@/lib/validation";
import { deliverProjectLead } from "@/lib/leads";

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

  try {
    await deliverProjectLead(parsed.data);
  } catch (err) {
    console.error("[api/start-project] failed to deliver lead", err);
    return NextResponse.json({ error: "Something went wrong sending your request. Please try again or email us directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
