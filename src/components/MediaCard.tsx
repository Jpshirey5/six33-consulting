import Image from "next/image";
import Link from "next/link";

type MediaCardProps = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  meta?: string;
  text: string;
  cta?: string;
};

export default function MediaCard({
  href,
  image,
  imageAlt,
  title,
  meta,
  text,
  cta = "Read More",
}: MediaCardProps) {
  return (
    <article className="flex h-full flex-col bg-white">
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-sand">
        <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col px-1 pt-6">
        <h3 className="font-serif text-2xl font-semibold leading-snug text-ink">
          <Link href={href} className="hover:text-bronze-deep">
            {title}
          </Link>
        </h3>
        {meta && <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-stone">{meta}</p>}
        <p className="mt-4 flex-1 text-sm leading-relaxed text-stone">{text}</p>
        <Link
          href={href}
          className="mt-6 inline-flex w-fit items-center bg-bronze px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-bronze-deep"
        >
          {cta} →
        </Link>
      </div>
    </article>
  );
}
