import type { ReactNode } from "react";
import Image from "next/image";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  image?: string;
  imageAlt?: string;
  split?: boolean;
};

/**
 * Inner-page opener in the Religionis format: a darkened photo band, or a
 * split layout with copy on ink and a photograph beside it.
 */
export default function PageIntro({
  eyebrow,
  title,
  text,
  image = "/images/hero.jpg",
  imageAlt = "",
  split = false,
}: PageIntroProps) {
  if (split) {
    return (
      <section className="grid bg-ink text-white lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze">{eyebrow}</p>
          <h1 className="mt-6 max-w-xl font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {text && <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">{text}</p>}
        </div>
        <div className="relative min-h-[280px] lg:min-h-[520px]">
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[42vh] overflow-hidden bg-ink text-white">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/60" />
      <div className="relative mx-auto flex min-h-[42vh] max-w-[1200px] flex-col justify-end px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze">{eyebrow}</p>
        <div aria-hidden="true" className="mt-5 h-px w-16 bg-bronze" />
        <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{text}</p>}
      </div>
    </section>
  );
}
