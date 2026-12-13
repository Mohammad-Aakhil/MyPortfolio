import { mcaProjects, type McaProject } from "@/content/mca";
import { contact } from "@/content/site";
import SectionHeader from "../ui/SectionHeader";
import { ArrowUpRight, Github } from "../ui/Icons";
import ShotGallery from "./ShotGallery";

function Body({ p }: { p: McaProject }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-3">
        <h3 id={`${p.id}-title`} className="text-2xl font-bold md:text-3xl">
          {p.name}
        </h3>
        {p.badge && <span className="chip text-accent">{p.badge}</span>}
      </div>

      <dl className="mt-5 space-y-5">
        <div>
          <dt className="label mb-1.5">Problem</dt>
          <dd className="leading-relaxed text-paper/85">{p.problem}</dd>
        </div>
        <div>
          <dt className="label mb-1.5">What I built</dt>
          <dd>
            <ul className="space-y-2.5">
              {p.built.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-paper/85">
                  <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
        {p.results && (
          <div>
            <dt className="label mb-2">Result</dt>
            <dd>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {p.results.map((r) => (
                  <li key={r.label} className="rounded-xl border border-line bg-ink px-3 py-2.5">
                    <span className="block font-mono text-lg font-medium text-accent">{r.value}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{r.label}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
        <div>
          <dt className="label mb-1.5">Stack</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <p className="text-sm text-muted">{p.quality}</p>
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost py-2 text-sm">
          <Github className="h-4 w-4" /> Code on GitHub
          <span className="sr-only">: {p.name} (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

export default function McaProjects() {
  const [lead, ...rest] = mcaProjects;

  return (
    <section
      id="mca-projects"
      aria-labelledby="mca-title"
      className="relative border-y border-line bg-ink-2/60 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="MCA Projects"
          id="mca-title"
          title="Academic projects, rebuilt properly."
          intro="Built during my MCA and cleaned up in December 2026 with CI and proper READMEs. These are kept separate from my professional work. They run locally, so the links go to the code."
        />

        <div className="space-y-6 md:ml-[9rem]">
          <article
            aria-labelledby={`${lead.id}-title`}
            className="reveal grid grid-cols-1 gap-8 rounded-3xl border border-line bg-ink p-6 md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10"
          >
            <Body p={lead} />
            <ShotGallery shots={lead.shots} name={lead.name} sizes="(min-width: 1024px) 560px, 100vw" />
          </article>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {rest.map((p) => (
              <article
                key={p.id}
                aria-labelledby={`${p.id}-title`}
                className="reveal flex min-w-0 flex-col gap-7 rounded-3xl border border-line bg-ink p-6 md:p-8"
              >
                <ShotGallery shots={p.shots} name={p.name} sizes="(min-width: 1024px) 520px, 100vw" />
                <Body p={p} />
              </article>
            ))}
          </div>

          <p className="reveal pt-2">
            <a
              href={contact.githubRepos}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted hover:text-accent"
            >
              More on GitHub <ArrowUpRight className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
