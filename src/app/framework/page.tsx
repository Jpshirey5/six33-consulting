import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Container from "@/components/Container";
import QuoteBand from "@/components/QuoteBand";
import FinalCta, { VerseBand } from "@/components/FinalCta";
import { solution } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The Six33 Framework",
  description:
    "Faith first, family second, ministry third. Three questions Six33 Consulting comes back to in every engagement, and the work that follows from them.",
  alternates: { canonical: "/framework" },
  openGraph: { title: `The Six33 Framework | ${site.name}`, url: "/framework" },
};

const pillars = [
  {
    number: "01.",
    name: "Faith first",
    question: "Am I leading from a healthy relationship with God?",
    body: [
      "Before leading a team, running a ministry, building an organization, or serving anyone else, a leader has to stay rooted in their own relationship with God.",
      "Matthew 6:33 is not just where the name comes from. It is the order everything else gets built on. When the work of ministry quietly replaces the relationship that started it, everything downstream gets harder, and usually nobody notices for a while.",
    ],
  },
  {
    number: "02.",
    name: "Family second",
    question: "Does the way I lead allow me to be present for the people God has entrusted to me?",
    body: [
      "The people closest to you should not receive whatever is left over.",
      "Healthy ministry leadership should leave room to actually be present with your spouse, your kids, and the people at home. The goal is not to become more productive. It is to build rhythms and systems that let you serve faithfully without ministry consuming everything else.",
    ],
  },
  {
    number: "03.",
    name: "Ministry third",
    question: "Are my ministry and systems helping me accomplish what actually matters?",
    body: [
      "Whether you are leading worship, pastoring, managing volunteers, running production, or building a ministry organization, your systems should support the calling instead of becoming the calling.",
      "Ministry third does not mean ministry matters less. In practice it usually means the ministry gets healthier, because it stops depending on one exhausted person to hold it together.",
    ],
  },
];

export default function FrameworkPage() {
  return (
    <>
      <PageIntro
        split
        eyebrow="The Six33 Framework"
        title={
          <>
            Faith first. Family second.
            <br />
            Ministry third.
          </>
        }
        text="Three questions, always in the same order. They shape how we diagnose problems, what we recommend, and what we refuse to recommend."
        image="/images/prayer.jpg"
      />
      <VerseBand />

      <section aria-label="The three questions" className="bg-white py-16 sm:py-24">
        <Container>
          <div className="space-y-14">
            {pillars.map((p) => (
              <article key={p.number} className="grid gap-8 border-t border-line pt-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">{p.number}</p>
                  <h2 className="mt-4 font-serif text-4xl font-semibold text-ink">{p.name}</h2>
                </div>
                <div>
                  <p className="font-serif text-2xl italic leading-snug text-ink sm:text-3xl">{p.question}</p>
                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone sm:text-base">
                    {p.body.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <QuoteBand
        image="/images/hero.jpg"
        title="Faith → Family → Ministry"
        text="When these are properly ordered, ministry tends to get healthier, more sustainable, and more fruitful. When they are out of order, the ministry can still look fine from the outside for years."
      />

      <section aria-labelledby="outcomes-heading" className="bg-cream py-16 sm:py-24">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">What it looks like in practice</p>
          <h2 id="outcomes-heading" className="mt-4 max-w-2xl font-serif text-4xl font-semibold text-ink">
            A framework is only useful if it builds something.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone">
            The order above decides what we work on. These five are what we are actually building toward in every
            engagement.
          </p>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {solution.map((item, i) => (
              <li key={item.title} className="bg-white p-6">
                <p className="font-heading text-3xl font-medium text-ink/30">0{i + 1}.</p>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
