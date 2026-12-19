import QuoteBand from "./QuoteBand";
import { site } from "@/lib/site";

export default function FinalCta() {
  return (
    <QuoteBand
      image="/images/prayer.jpg"
      title="Bring one thing back into order. Start there."
      text="Tell us what you are carrying and where it is breaking down. If Six33 is a fit, we will tell you exactly what working together would look like. If it is not, we will tell you that too."
    />
  );
}

export function VerseBand() {
  return (
    <QuoteBand
      image="/images/quote-band.jpg"
      title={site.verse.text}
      text={site.verse.reference}
    />
  );
}
