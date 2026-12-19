import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import Container from "@/components/Container";
import FinalCta from "@/components/FinalCta";
import BookingCta from "@/components/BookingCta";
import { audiences } from "@/lib/audiences";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "Six33 Consulting works with worship leaders, pastors, ministry directors, production leaders, and church staff who are carrying more than any one person should have to hold.",
  alternates: { canonical: "/who-we-serve" },
  openGraph: { title: `Who We Serve | ${site.name}`, url: "/who-we-serve" },
};

const images = ["/images/worship-crowd.jpg", "/images/leaders.jpg", "/images/production.jpg", "/images/consulting.jpg"];

export default function WhoWeServePage() {
  return (
    <>
      <PageIntro
        eyebrow="Who we serve"
        title={
          <>
            Built for the leaders
            <br />
            carrying the most.
          </>
        }
        text="If the ministry you lead works largely because you are personally holding it together, you are exactly who this is for. Different roles, same problem."
        image="/images/leaders.jpg"
      />

      <section aria-label="Audiences" className="bg-white py-16 sm:py-24">
        <Container>
          <div className="space-y-16">
            {audiences.map((a, i) => (
              <article key={a.id} id={a.id} className="scroll-mt-24 grid gap-10 lg:grid-cols-2 lg:items-center">
                <div className={`relative min-h-[320px] overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image src={images[i]} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">{a.eyebrow}</p>
                  <h2 className="mt-4 font-serif text-3xl font-semibold text-ink sm:text-4xl">{a.title}</h2>
                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone sm:text-base">
                    {a.text.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-bronze-deep">
                    Who this usually is
                  </p>
                  <ul className="mt-4 space-y-2">
                    {a.who.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-stone">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <BookingCta align="left" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
