import { Resend } from "resend";
import { NextResponse } from "next/server";
import { CHECKLIST_URL, getPreLaunchChecklist } from "@/lib/checklist";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Sends the pre-launch QA checklist to the visitor and notifies the team.
// If the visitor opts in to updates, they are also saved as a Resend contact
// (added to RESEND_SEGMENT_ID when that is set).
export async function POST(req: Request) {
  let body: { email?: unknown; optIn?: unknown; website?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const optIn = body.optIn === true;
  const source = typeof body.source === "string" ? body.source.slice(0, 200) : "unknown";

  const from = `Annoture <${process.env.NOTIFY_EMAIL!}>`;
  const sections = getPreLaunchChecklist();
  const outline = sections.map((s, i) => `${i + 1}. ${s.title} (${s.items.length} checks)`).join("\n");

  const sent = await resend.emails.send({
    from,
    to: email,
    subject: "Your pre-launch QA checklist",
    text: [
      "Hi,",
      "",
      "Here's your pre-launch QA checklist:",
      CHECKLIST_URL,
      "",
      "Open it on any device to tick items off as you go, or use the \"Print / save as PDF\" button to keep a copy.",
      "",
      "What it covers:",
      outline,
      "",
      "When you find something while working through it, Annoture can capture the screenshot, URL, browser and OS in one click: https://annoture.com",
      "",
      "The Annoture team",
    ].join("\n"),
  });

  if (sent.error) {
    console.error("checklist email failed", sent.error);
    return NextResponse.json({ error: "We couldn't send the email. Please try again." }, { status: 502 });
  }

  const segmentId = process.env.RESEND_SEGMENT_ID;
  await Promise.allSettled([
    resend.emails.send({
      from,
      to: process.env.NOTIFY_EMAIL!,
      subject: `Checklist download: ${email}`,
      text: `Email: ${email}\nOpted in to updates: ${optIn ? "yes" : "no"}\nSource: ${source}`,
    }),
    optIn
      ? resend.contacts.create({
          email,
          unsubscribed: false,
          ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
        })
      : Promise.resolve(),
  ]);

  return NextResponse.json({ ok: true });
}
