export default function SectionHeader({
  index,
  eyebrow,
  title,
  id,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: string;
  id: string;
  intro?: string;
}) {
  return (
    <div className="reveal mb-12 grid grid-cols-1 gap-4 md:mb-16 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-x-4">
      <p className="label flex items-baseline gap-3 pt-2">
        <span className="text-accent">{index}</span>
        <span>{eyebrow}</span>
      </p>
      <div>
        <h2 id={id} className="text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02] font-bold">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </div>
  );
}
