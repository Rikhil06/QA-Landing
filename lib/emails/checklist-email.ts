// Branded HTML email for the pre-launch QA checklist download.
//
// Email clients are far stricter than browsers: table layout, inline styles,
// no SVG, no web fonts or CSS variables. The logo is the PNG app icon the site
// already serves at /apple-icon. Colours come from the brand page (/brand).
// Kept free of app imports so it can be rendered on its own for previews.

export type ChecklistEmailSection = { title: string; count: number };

type Options = {
  checklistUrl: string;
  signupHref: string;
  sections: ChecklistEmailSection[];
};

const C = {
  bg: "#F4F4F5",
  card: "#FFFFFF",
  ink: "#0F0F0F",
  body: "#52525B",
  muted: "#A1A1AA",
  border: "#E4E4E7",
  violet: "#8B5CF6",
  violetSoft: "#F5F3FF",
  blue: "#3B82F6",
};

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function button(href: string, label: string, primary: boolean): string {
  const bg = primary ? C.violet : C.ink;
  return `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center" bgcolor="${bg}" style="border-radius:10px;background:${bg};${
        primary ? `background-image:linear-gradient(135deg, ${C.violet} 0%, ${C.blue} 100%);` : ""
      }">
        <a href="${href}" target="_blank"
           style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:15px;font-weight:600;line-height:20px;color:#FFFFFF;text-decoration:none;border-radius:10px;">
          ${label}
        </a>
      </td>
    </tr>
  </table>`;
}

export function renderChecklistEmail({ checklistUrl, signupHref, sections }: Options) {
  const totalChecks = sections.reduce((n, s) => n + s.count, 0);

  const rows = sections
    .map(
      (s, i) => `
      <tr>
        <td width="32" valign="top" style="padding:9px 0;border-top:1px solid ${C.border};font-family:${FONT};font-size:13px;font-weight:700;color:${C.violet};">${i + 1}</td>
        <td valign="top" style="padding:9px 0;border-top:1px solid ${C.border};font-family:${FONT};font-size:14px;color:${C.ink};">${s.title}</td>
        <td valign="top" align="right" style="padding:9px 0;border-top:1px solid ${C.border};font-family:${FONT};font-size:13px;color:${C.muted};white-space:nowrap;">${s.count} checks</td>
      </tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>Your pre-launch QA checklist</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    ${sections.length} sections, ${totalChecks} checks - open it on any device and tick items off as you go.
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.bg}" style="background:${C.bg};">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">

          <!-- Header -->
          <tr>
            <td bgcolor="${C.ink}" style="background:${C.ink};border-radius:16px 16px 0 0;padding:22px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" style="padding-right:10px;">
                    <img src="https://annoture.com/apple-icon" width="32" height="32" alt="" style="display:block;border:0;border-radius:8px;">
                  </td>
                  <td valign="middle" style="font-family:${FONT};font-size:18px;font-weight:600;letter-spacing:-0.2px;color:#FFFFFF;">
                    Annoture
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td bgcolor="${C.card}" style="background:${C.card};padding:36px 32px 8px;">
              <p style="margin:0 0 10px;font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:${C.violet};">Free resource</p>
              <h1 style="margin:0 0 14px;font-family:${FONT};font-size:26px;line-height:32px;font-weight:700;letter-spacing:-0.4px;color:${C.ink};">Your pre-launch QA checklist is ready</h1>
              <p style="margin:0 0 26px;font-family:${FONT};font-size:15px;line-height:24px;color:${C.body};">
                ${sections.length} sections and ${totalChecks} checks to run before every release. Open it on any device to tick items off as you go - your progress is saved - or print it and use it on paper.
              </p>
              ${button(checklistUrl, "Open the checklist &rarr;", true)}
              <p style="margin:14px 0 0;font-family:${FONT};font-size:12px;line-height:18px;color:${C.muted};">
                Or paste this link into your browser: <a href="${checklistUrl}" style="color:${C.muted};">${checklistUrl.replace("https://", "")}</a>
              </p>
            </td>
          </tr>

          <!-- What's inside -->
          <tr>
            <td bgcolor="${C.card}" style="background:${C.card};padding:28px 32px 8px;">
              <p style="margin:0 0 6px;font-family:${FONT};font-size:14px;font-weight:600;color:${C.ink};">What's inside</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${rows}
              </table>
            </td>
          </tr>

          <!-- Product -->
          <tr>
            <td bgcolor="${C.card}" style="background:${C.card};padding:24px 32px 36px;border-radius:0 0 16px 16px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.violetSoft}" style="background:${C.violetSoft};border-radius:12px;">
                <tr>
                  <td style="padding:24px;">
                    <p style="margin:0 0 6px;font-family:${FONT};font-size:16px;font-weight:600;color:${C.ink};">Found a bug while testing?</p>
                    <p style="margin:0 0 18px;font-family:${FONT};font-size:14px;line-height:22px;color:${C.body};">
                      Annoture captures the screenshot, URL, browser, OS and screen size in one click, and puts every issue on a shared board so nothing slips through before launch.
                    </p>
                    ${button(signupHref, "Try Annoture free", false)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding:24px 16px 0;font-family:${FONT};font-size:12px;line-height:18px;color:${C.muted};">
              You're receiving this because you requested the pre-launch QA checklist on
              <a href="https://annoture.com" style="color:${C.muted};">annoture.com</a>.<br>
              Annoture - visual bug capture for QA teams.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "Your pre-launch QA checklist is ready",
    "",
    `${sections.length} sections and ${totalChecks} checks to run before every release:`,
    checklistUrl,
    "",
    "Open it on any device to tick items off as you go, or print it and use it on paper.",
    "",
    "What's inside:",
    ...sections.map((s, i) => `${i + 1}. ${s.title} (${s.count} checks)`),
    "",
    "Found a bug while testing? Annoture captures the screenshot, URL, browser, OS and screen size in one click:",
    signupHref,
    "",
    "The Annoture team",
  ].join("\n");

  return { html, text };
}
