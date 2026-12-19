import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import Container from "@/components/Container";
import QuoteBand from "@/components/QuoteBand";
import BookingCta from "@/components/BookingCta";
import { site } from "@/lib/site";
import { bookingSubline } from "@/lib/services";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us a little about your church and what is most stuck right now, then pick a time for a free discovery call with Six33 Consulting.",
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact | ${site.name}`, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Let's talk about what you are carrying."
        title="Let's talk about what you are carrying."
        image="/images/prayer.jpg"
      />

      <section className="relative bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_0.9fr]">
            <div className="grid gap-10 sm:grid-cols-2">
              <article>
                <h2 className="font-serif text-2xl font-semibold text-ink">Book a discovery call</h2>
                <div aria-hidden="true" className="mt-4 h-px w-10 bg-bronze" />
                <p className="mt-4 text-sm leading-relaxed text-stone">{bookingSubline}</p>
                <div className="mt-6">
                  <BookingCta align="left" />
                </div>
              </article>
              <article>
                <h2 className="font-serif text-2xl font-semibold text-ink">Write to John directly</h2>
                <div aria-hidden="true" className="mt-4 h-px w-10 bg-bronze" />
                <p className="mt-4 text-sm leading-relaxed text-stone">
                  Would rather just email? {site.email} goes straight to John.
                </p>
                <a href={`mailto:${site.email}`} className="mt-6 inline-block text-sm font-semibold text-ink hover:text-bronze-deep">
                  {site.email}
                </a>
              </article>
            </div>

            <aside className="bg-cream px-8 py-10 lg:-mt-16">
              <h2 className="font-serif text-3xl font-semibold leading-tight text-ink">
                No pitch, no pressure. Just a real conversation about your ministry and where it is straining.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-stone">
                Tell us what you are carrying and where it is breaking down. If Six33 is a fit, we will tell you
                exactly what working together would look like. If it is not, we will tell you that too.
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <QuoteBand
        image="/images/hero.jpg"
        title="Bring one thing back into order. Start there."
        text="Consulting for church and ministry leaders, so the ministry stops running on one person holding everything together."
      />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-ink">Reach us directly</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Based in {site.founder.location}. Email goes straight to John.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-ink">
                <li>Based in: {site.founder.location}</li>
                <li>
                  Email:{" "}
                  <a href={`mailto:${site.email}`} className="hover:text-bronze-deep">
                    {site.email}
                  </a>
                </li>
                <li>
                  Web:{" "}
                  <Link href="/" className="hover:text-bronze-deep">
                    {site.url.replace(/^https?:\/\//, "")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-serif text-3xl font-semibold text-ink">How we work</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Is everything virtual? Yes, unless noted. Team and staff sessions can be done in person, with
                travel quoted separately.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-ink">
                <li>Discovery call: virtual, start with the booking form</li>
                <li>Guest worship leading: Tampa Bay, Florida, and open to travel</li>
                <li>Team and staff sessions: virtual or in person</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
