const REGISTER_URL = "https://app.annoture.com/register";

/**
 * Builds the app sign-up URL tagged with where the click came from, so the app
 * can record which marketing page and which button produced each account.
 *
 *   utm_source   annoture.com (always)
 *   utm_medium   website (always)
 *   utm_campaign placement of the button, e.g. "hero", "nav", "inline", "pricing-team"
 *   utm_content  path of the page the button sits on, e.g. "/blog/some-post"
 *
 * The app should read these on /register and store them with the new account.
 */
export function signupUrl(page: string, placement: string): string {
  const params = new URLSearchParams({
    utm_source: "annoture.com",
    utm_medium: "website",
    utm_campaign: placement,
    utm_content: page,
  });
  return `${REGISTER_URL}?${params.toString()}`;
}
