import { site } from "./site";

/** The answers we carry from the website form into Calendly so nobody types them twice. */
export type BookingPrefill = {
  firstName?: string;
  lastName?: string;
  email?: string;
};

/**
 * Calendly event URL, with whatever the form already told us filled in.
 * `name` and `email` are Calendly built-ins, so they always apply. If the
 * event grows custom questions, Calendly maps them to a1, a2, ... in the order
 * they appear on the event.
 */
export function calendlySrc(prefill?: BookingPrefill) {
  const url = site.bookingUrl;
  const params = new URLSearchParams({
    hide_gdpr_banner: "1",
    background_color: "ffffff",
    text_color: "251f19",
    primary_color: "f48d16",
  });

  const name = [prefill?.firstName, prefill?.lastName].filter(Boolean).join(" ").trim();
  if (name) params.set("name", name);
  if (prefill?.email) params.set("email", prefill.email);

  return `${url}${url.includes("?") ? "&" : "?"}${params.toString()}`;
}
