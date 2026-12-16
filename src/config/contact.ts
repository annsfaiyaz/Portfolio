// Public build-time settings for the static export. Only accept browser-safe URLs.
function httpsUrl(value?: string) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
}

const profile = httpsUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL);

export const contact = {
  bookingUrl: httpsUrl(process.env.NEXT_PUBLIC_BOOKING_URL),
  endpoint: httpsUrl(process.env.NEXT_PUBLIC_CONTACT_ENDPOINT),
  linkedIn:
    /^https:\/\/(?:[a-z]+\.)?linkedin\.com\/(?:in|company)\/[^/?#]+/i.test(
      profile,
    )
      ? profile
      : "",
  responseTime: process.env.NEXT_PUBLIC_RESPONSE_TIME?.trim(),
};
