import Image from "next/image";

type QuoteBandProps = {
  image?: string;
  title: string;
  text: string;
};

export default function QuoteBand({ image = "/images/quote-band.jpg", title, text }: QuoteBandProps) {
  return (
    <section className="relative min-h-[420px] overflow-hidden bg-ink">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/25" />
      <div className="relative mx-auto flex min-h-[420px] max-w-[1200px] items-center justify-end px-5 py-16 sm:px-8">
        <div className="w-full max-w-xl bg-bronze px-8 py-12 text-white sm:px-12 sm:py-16">
          <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
          <div aria-hidden="true" className="mt-6 h-px w-12 bg-white/70" />
          <p className="mt-6 text-sm leading-relaxed text-white/90 sm:text-base">{text}</p>
        </div>
      </div>
    </section>
  );
}
