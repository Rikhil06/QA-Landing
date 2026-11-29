import { Resend } from "resend";
import { NextResponse } from "next/server";
import { CHECKLIST_PATH, CHECKLIST_URL, getPreLaunchChecklist } from "@/lib/checklist";
import { renderChecklistEmail } from "@/lib/emails/checklist-email";
import { signupUrl } from "@/lib/signup";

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
  const { html, text } = renderChecklistEmail({
    checklistUrl: CHECKLIST_URL,
    signupHref: signupUrl(CHECKLIST_PATH, "checklist-email"),
    sections: getPreLaunchChecklist().map((s) => ({ title: s.title, count: s.items.length })),
  });

  const sent = await resend.emails.send({
    from,
    to: email,
    subject: "Your pre-launch QA checklist",
    html,
    text,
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
