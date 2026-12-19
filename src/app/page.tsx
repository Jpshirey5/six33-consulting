import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import MediaCard from "@/components/MediaCard";
import SectionKicker from "@/components/SectionKicker";
import QuoteBand from "@/components/QuoteBand";
import FinalCta, { VerseBand } from "@/components/FinalCta";
import Container from "@/components/Container";
import FounderPortrait from "@/components/FounderPortrait";
import { framework } from "@/components/Pillars";
import { coreAreas, engagements } from "@/lib/services";
import { audiences } from "@/lib/audiences";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  alternates: { canonical: "/" },
};

const engagementImages = ["/images/reset.jpg", "/images/rebuild.jpg", "/images/consulting.jpg"];
const audienceImages = ["/images/worship-crowd.jpg", "/images/leaders.jpg", "/images/production.jpg", "/images/consulting.jpg"];

const scenes = [
  "The worship leader who is doing everything, because it is faster than explaining it.",
  "The pastor with forty-seven things living in his head and no place to put them.",
  "The volunteer team that only works because one person knows how everything works.",
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-labelledby="framework-heading" className="relative bg-white pb-8 pt-16 sm:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.6fr_0.9fr] lg:items-stretch">
            <ul className="grid gap-10 sm:grid-cols-3">
              {framework.map((item, i) => (
                <li key={item.name}>
                  <div className="mb-6 text-ink" aria-hidden="true">
                    {i === 0 && (
                      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M24 8v32M16 16h16" />
                        <circle cx="24" cy="24" r="16" />
                      </svg>
                    )}
                    {i === 1 && (
                      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <circle cx="16" cy="16" r="5" />
                        <circle cx="32" cy="16" r="5" />
                        <path d="M8 36c1.5-6 5-9 8-9s6.5 3 8 9M24 36c1.5-6 5-9 8-9s6.5 3 8 9" />
                      </svg>
                    )}
                    {i === 2 && (
                      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M10 38V20l14-10 14 10v18H10z" />
                        <path d="M20 38V26h8v12" />
                      </svg>
                    )}
                  </div>
                  <h3 id={i === 0 ? "framework-heading" : undefined} className="font-serif text-2xl font-semibold text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm text-bronze-deep">
                    {item.name === "Faith" ? "Faith First" : item.name === "Family" ? "Family Second" : "Ministry Third"}
                  </p>
                  <div aria-hidden="true" className="mt-4 h-px w-10 bg-bronze" />
                  <p className="mt-4 text-sm leading-relaxed text-stone">{item.text}</p>
                  <Link href="/framework" className="mt-4 inline-block text-sm font-medium text-bronze-deep hover:underline">
                    {item.question}
                  </Link>
                </li>
              ))}
            </ul>

            <aside className="bg-bronze px-8 py-10 text-white lg:-mt-28 lg:min-h-[420px] lg:px-10 lg:py-14">
              <h2 className="font-serif text-3xl font-semibold leading-tight">
                How do I get all of this out of my head and into a system that actually works?
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-white/90">
                Most ministry leaders are responsible for people, services, volunteers, technology, communication,
                planning, administration, and a hundred details nobody else sees. The ministry keeps working because
                someone is personally holding it together.
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <section aria-labelledby="areas-heading" className="bg-white py-16 sm:py-24">
        <Container>
          <SectionKicker id="areas-heading" kicker="Where we work, and what changes" title="Two Areas of Work" />
          <ul className="mt-12 grid gap-10 md:grid-cols-2">
            {coreAreas.map((area, i) => (
              <li key={area.slug}>
                <MediaCard
                  href={`/services#${area.slug}`}
                  image={i === 0 ? "/images/worship.jpg" : "/images/systems.jpg"}
                  imageAlt=""
                  title={area.name}
                  meta={area.short}
                  text={area.summary}
                  cta="See what this includes"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="problem-heading" className="bg-cream py-16 sm:py-24">
        <Container>
          <h2 id="problem-heading" className="max-w-3xl font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            You are not disorganized. You are carrying too much.
          </h2>
          <ul className="mt-6 max-w-3xl space-y-3">
            {scenes.map((scene) => (
              <li key={scene} className="text-sm leading-relaxed text-stone sm:text-base">
                {scene}
              </li>
            ))}
          </ul>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
            <FounderPortrait />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">Our founder</p>
              <h3 className="mt-4 font-serif text-4xl font-semibold text-ink">{site.founder.name}</h3>
              <p className="mt-2 text-sm text-stone">
                {site.founder.title}, {site.name}
              </p>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-stone">
                {site.founder.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="engagements-heading" className="bg-white py-16 sm:py-24">
        <Container>
          <SectionKicker id="engagements-heading" kicker="Ways we work together" title="Three Engagements" />
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-stone sm:text-base">
            Which one makes sense depends on what you are carrying. That is what the discovery call is for.
          </p>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {engagements.map((engagement, i) => (
              <li key={engagement.slug}>
                <MediaCard
                  href="/services"
                  image={engagementImages[i]}
                  imageAlt=""
                  title={engagement.name}
                  meta={engagement.brief}
                  text={engagement.format}
                />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm font-medium text-ink">
            Full details and pricing are covered after your discovery call.
          </p>
        </Container>
      </section>

      <section aria-labelledby="serve-heading" className="bg-cream py-16 sm:py-24">
        <Container>
          <SectionKicker id="serve-heading" kicker="Built for the leaders carrying the most" title="Who We Serve" />
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.slice(0, 3).map((audience, i) => (
              <li key={audience.id}>
                <MediaCard
                  href={`/who-we-serve#${audience.id}`}
                  image={audienceImages[i]}
                  imageAlt=""
                  title={audience.label}
                  meta={audience.eyebrow}
                  text={audience.short}
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <QuoteBand
        image="/images/worship-crowd.jpg"
        title="Lead the ministry without carrying the whole ministry."
        text="Clarity, healthy teams, and systems that hold up after you walk out of the room."
      />

      <section className="bg-white py-16">
        <Container>
          <div className="flex flex-col gap-6 border border-line bg-cream p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-ink">
                Need a worship leader for a Sunday or special event?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone sm:text-base">
                I come and lead your existing team. Based in Tampa Bay, available across Florida, and open to travel.
              </p>
            </div>
            <Link
              href="/worship-leading"
              className="inline-flex shrink-0 items-center bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-charcoal"
            >
              Check availability
            </Link>
          </div>
        </Container>
      </section>

      <VerseBand />
      <FinalCta />
    </>
  );
}
