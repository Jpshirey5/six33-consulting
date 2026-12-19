import Image from "next/image";
import { heroHeadlines, site } from "@/lib/site";

const headline = heroHeadlines[0];

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative min-h-[78vh] overflow-hidden bg-ink text-white">
      <Image
        src="/images/worship-crowd.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_70%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/70" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/55 to-ink/35"
      />
      <div className="relative mx-auto flex min-h-[78vh] max-w-[1200px] flex-col justify-end px-5 py-16 sm:px-8 sm:py-24">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-bronze">{site.tagline}</p>
        <h1 id="hero-heading" className="max-w-3xl font-serif text-[2.8rem] font-semibold leading-[1.08] sm:text-6xl lg:text-[4.5rem]">
          {headline.lines[0]} {headline.lines[1]}
        </h1>
        <div aria-hidden="true" className="mt-8 h-px w-16 bg-bronze" />
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{headline.sub}</p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75">
          Consulting for church and ministry leaders, so the ministry stops running on one person holding
          everything together.
        </p>
      </div>
    </section>
  );
}
