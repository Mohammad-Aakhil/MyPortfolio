import { roles } from "@/content/experience";
import SectionHeader from "./ui/SectionHeader";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32"
    >
      <SectionHeader
        index="02"
        eyebrow="Experience"
        id="experience-title"
        title="From intern to production systems, at the same startup."
      />

      <ol className="exp-timeline relative md:ml-[9rem]">
        {/* The rail, and an accent fill that grows as you scroll through the section */}
        <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line" />
        <span aria-hidden className="exp-fill absolute top-2 bottom-2 left-[7px] w-px bg-accent" />

        {roles.map((r, idx) => (
          <li key={r.title} className="reveal relative pb-16 pl-10 last:pb-0">
            <span
              aria-hidden
              className={`absolute top-2 left-0 h-[15px] w-[15px] rounded-full border-2 ${
                idx === 0 ? "border-accent bg-ink shadow-[0_0_0_6px_rgba(118,185,0,0.12)]" : "border-line-strong bg-ink"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl font-bold md:text-3xl">{r.title}</h3>
              <p className="font-mono text-sm text-accent">{r.dates}</p>
            </div>
            <p className="mt-1 text-muted">
              {r.company} · {r.location}
            </p>
            {r.context && <p className="mt-3 max-w-3xl text-paper/85">{r.context}</p>}

            <div className={`mt-6 grid grid-cols-1 gap-6 ${r.groups.length > 1 ? "lg:grid-cols-3" : ""}`}>
              {r.groups.map((g, gi) => (
                <div key={g.label ?? gi} className={r.groups.length > 1 ? "rounded-2xl border border-line bg-ink-2 p-5" : ""}>
                  {g.label && <p className="label mb-3">{g.label}</p>}
                  <ul className="space-y-3">
                    {g.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed text-paper/85">
                        <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
