import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Container from "@/components/Container";
import FounderPortrait from "@/components/FounderPortrait";
import QuoteBand from "@/components/QuoteBand";
import FinalCta, { VerseBand } from "@/components/FinalCta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "John Shirey has spent his life in two worlds: local church ministry and technology systems. Six33 Consulting is what happens when those two meet.",
  alternates: { canonical: "/about" },
  openGraph: { title: `About | ${site.name}`, url: "/about" },
};

const disciplines = [
  {
    title: "Ministry",
    text: "Serving in the local church since he was fourteen, and still serving today. He knows what a Saturday night before Easter actually feels like.",
  },
  {
    title: "Worship and production",
    text: "Leading worship, building teams, running rehearsals, and holding together the weekend, including the ProPresenter file nobody else knows how to open.",
  },
  {
    title: "Technology and systems",
    text: "Years in technology sales engineering and business systems. Diagnosing how work actually flows, then rebuilding it into something repeatable.",
  },
  {
    title: "Building things",
    text: "Founder of Sermon Slide Pro, a tool that turns sermons into presentation slides in a fraction of the time. He builds what he recommends.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        split
        eyebrow="About"
        title={
          <>
            We understand ministry.
            <br />
            We also understand systems.
          </>
        }
        text="Most people who understand church ministry do not think in systems. Most people who think in systems have never run a Sunday. Six33 exists in the overlap."
        image="/images/about-hero.jpg"
        imageAlt="A church building"
      />

      <section aria-labelledby="founder-heading" className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <FounderPortrait priority />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">Our founder</p>
              <h2 id="founder-heading" className="mt-4 font-serif text-4xl font-semibold text-ink">
                {site.founder.name}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-stone">
                {site.founder.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="disciplines-heading" className="bg-cream py-16 sm:py-24">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">The combination</p>
          <h2 id="disciplines-heading" className="mt-4 max-w-2xl font-serif text-4xl font-semibold text-ink">
            Four things that rarely show up together.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone">
            This is the whole differentiator. Not credentials, not a methodology. Someone who has actually carried
            the weekend and also knows how to build the system that carries it instead.
          </p>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.map((d) => (
              <li key={d.title} className="bg-white p-6">
                <h3 className="font-serif text-2xl font-semibold text-ink">{d.title}</h3>
                <div aria-hidden="true" className="mt-4 h-px w-10 bg-bronze" />
                <p className="mt-4 text-sm leading-relaxed text-stone">{d.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="why-heading" className="bg-white py-16 sm:py-24">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">Why Six33</p>
          <h2 id="why-heading" className="mt-4 max-w-2xl font-serif text-4xl font-semibold text-ink">
            The name comes from Matthew 6:33.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone">
            Seek first the kingdom of God, and all these things will be provided. Faith first, family second,
            ministry third. Easy to say. Hard to keep when the ministry depends on you remembering everything.
          </p>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Nobody chose the chaos",
                text: "The ministry grew, a volunteer left, a system never got built, and it was always faster to just handle it yourself. That works for a while. Then it quietly becomes the job.",
              },
              {
                title: "Advice alone does not fix it",
                text: "Most leaders do not need another book or conference takeaway. They need someone to sit down with the actual mess, name the real bottleneck, and help build the thing that replaces it.",
              },
              {
                title: "Order is what we are after",
                text: "Not productivity for its own sake. Enough order that the ministry can keep working, the team can grow into it, and the leader still has something left for the people at home.",
              },
            ].map((card) => (
              <article key={card.title} className="border-t border-line pt-6">
                <h3 className="font-serif text-2xl font-semibold">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{card.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <QuoteBand
        image="/images/hero.jpg"
        title="Faith First. Family Second. Ministry Third."
        text="Seek first the kingdom of God, and all these things will be provided. Easy to say. Hard to keep when the ministry depends on you remembering everything."
      />
      <VerseBand />
      <FinalCta />
    </>
  );
}
