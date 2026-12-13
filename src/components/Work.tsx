import { work, type WorkItem } from "@/content/work";
import SectionHeader from "./ui/SectionHeader";
import { ArrowUpRight } from "./ui/Icons";

function Step({ n, label }: { n: string; label: string }) {
  return (
    <p className="label mb-3 flex items-center gap-2">
      <span className="grid h-5 w-5 place-items-center rounded-full border border-line-strong text-[0.6rem] text-accent">
        {n}
      </span>
      {label}
    </p>
  );
}

function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article
      aria-labelledby={`${item.id}-title`}
      className="reveal group relative overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors duration-300 hover:border-line-strong"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/10"
      />
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-6 pt-6 pb-5 md:px-8">
        <div className="flex items-start gap-5">
          <span aria-hidden className="font-display text-4xl leading-none font-extrabold text-line-strong md:text-5xl">
            {num}
          </span>
          <div>
            <p className="label">{item.kicker}</p>
            <h3 id={`${item.id}-title`} className="mt-1.5 text-2xl leading-tight font-bold md:text-[1.75rem]">
              {item.title}
            </h3>
          </div>
        </div>
        {item.status && (
          <p className="inline-flex items-center gap-2 rounded-full border border-sky/40 bg-sky/10 px-3 py-1 font-mono text-xs text-sky">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sky" />
            {item.status}
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 gap-8 px-6 py-7 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <Step n="1" label="Problem" />
          <p className="leading-relaxed text-paper/85">{item.problem}</p>
        </div>

        <div>
          <Step n="2" label="What I built" />
          <ul className="space-y-3">
            {item.built.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed text-paper/85">
                <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Step n="3" label="Result" />
          <ul className="grid grid-cols-1 gap-3">
            {item.results.map((m) => (
              <li key={m.value + m.label} className="rounded-xl border border-line bg-ink px-4 py-3">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xl font-medium text-accent md:text-2xl">{m.value}</span>
                  {m.note && <span className="tag-dev">{m.note}</span>}
                </span>
                <span className="mt-1 block text-sm leading-snug text-muted">{m.label}</span>
              </li>
            ))}
          </ul>
          {item.resultNote && <p className="mt-3 text-sm leading-relaxed text-muted">{item.resultNote}</p>}
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-4 md:px-8">
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {item.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        {item.link && (
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
          >
            {item.link.label}
            <ArrowUpRight className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
      </footer>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <SectionHeader
        index="03"
        eyebrow="Professional work"
        id="work-title"
        title="What I built at IgniteLegends."
        intro="Each card follows the same pattern: the problem, what I built, and the measured result. Figures tagged DEV or OFFLINE EVAL were not measured on production traffic."
      />
      <div className="grid grid-cols-1 gap-6 md:ml-[9rem]">
        {work.map((item, i) => (
          <WorkCard key={item.id} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
