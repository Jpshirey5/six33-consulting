import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import Container from "@/components/Container";
import MediaCard from "@/components/MediaCard";
import SectionKicker from "@/components/SectionKicker";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import BookingCta from "@/components/BookingCta";
import { coreAreas, engagements, packetNote, teamNote } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Worship leadership coaching and worship production and systems consulting for church leaders. Start with a free discovery call.",
  alternates: { canonical: "/services" },
  openGraph: { title: `Services | ${site.name}`, url: "/services" },
};

const areaImages = ["/images/worship.jpg", "/images/systems.jpg"];
const engagementImages = ["/images/reset.jpg", "/images/rebuild.jpg", "/images/consulting.jpg"];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title={
          <>
            Two areas of work.
            <br />
            One place to start.
          </>
        }
        text="Worship leadership and worship production. Most leaders start in one and find the other was part of the same problem."
        image="/images/worship-crowd.jpg"
      />

      <section aria-label="Areas of work" className="bg-white py-16 sm:py-24">
        <Container>
          <div className="space-y-16">
            {coreAreas.map((area, i) => (
              <article key={area.slug} id={area.slug} className="scroll-mt-24 grid gap-10 lg:grid-cols-2 lg:items-center">
                <div className={`relative min-h-[320px] overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image src={areaImages[i]} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">{area.name}</p>
                  <h2 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl">{area.headline}</h2>
                  <p className="mt-5 text-sm leading-relaxed text-stone sm:text-base">{area.summary}</p>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-bronze-deep">
                    What this can include
                  </p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {area.focus.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-stone">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-line pt-5 text-sm font-medium text-ink sm:text-base">{area.outcome}</p>
                  <BookingCta align="left" className="mt-8" />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="engagements-heading" className="bg-cream py-16 sm:py-24">
        <Container>
          <SectionKicker id="engagements-heading" kicker="Ways we work together" title="Three Engagements" />
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-stone">
            Which one makes sense depends on what you are carrying. That is what the discovery call is for.
          </p>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {engagements.map((engagement, i) => (
              <li key={engagement.slug} id={engagement.slug}>
                <MediaCard
                  href={site.bookingPath}
                  image={engagementImages[i]}
                  imageAlt=""
                  title={engagement.name}
                  meta={engagement.brief}
                  text={engagement.format}
                  cta="Book a discovery call"
                />
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm font-medium text-ink">{packetNote}</p>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-stone">{teamNote}</p>
          <BookingCta className="mt-10" />
        </Container>
      </section>

      <Faq />
      <FinalCta />
    </>
  );
}
