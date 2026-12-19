type SectionKickerProps = {
  kicker: string;
  title: string;
  id?: string;
};

export default function SectionKicker({ kicker, title, id }: SectionKickerProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze-deep">{kicker}</p>
      <div aria-hidden="true" className="mx-auto mt-4 h-px w-12 bg-bronze" />
      <h2 id={id} className="mt-5 font-serif text-4xl font-semibold text-ink sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
