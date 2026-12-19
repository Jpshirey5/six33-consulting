import Section, { type Background } from "./Section";
import BookingCta from "./BookingCta";
import { faqs } from "@/lib/site";

export default function Faq({ background = "cream" }: { background?: Background }) {
  return (
    <Section background={background} labelledBy="faq-heading">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">FAQ</p>
          <h2 id="faq-heading" className="mt-4 font-serif text-4xl font-semibold text-ink sm:text-5xl">
            Questions answered.
          </h2>
          <p className="mt-4 text-sm text-stone">Still curious?</p>
          <div className="mt-3">
            <BookingCta align="left" />
          </div>
        </div>
        <ul className="space-y-3">
          {faqs.map((f) => (
            <li key={f.q}>
              <details className="group border border-line bg-white">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-ink sm:text-base">
                  {f.q}
                  <span aria-hidden="true" className="faq-icon inline-flex h-6 w-6 shrink-0 items-center justify-center text-bronze transition-transform">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M7 1v12M1 7h12" />
                    </svg>
                  </span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-stone">{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
