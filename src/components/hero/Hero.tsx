import { profile, resumes } from "@/content/site";
import { STAGES } from "@/lib/pipeline";
import HeroPoster from "./HeroPoster";
import HeroVisual from "./HeroVisual";
import { ArrowDown, Download } from "../ui/Icons";

const legendColor: Record<string, string> = {
  data: "bg-accent",
  model: "bg-sky",
  gate: "bg-paper ring-1 ring-accent",
  out: "bg-paper",
};

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-28 pb-16 md:pt-32 lg:min-h-[100svh] lg:pb-24"
    >
      <div aria-hidden className="blueprint absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] -z-10 h-[38rem] w-[38rem] rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-6">
        <div className="relative z-10">
          <p className="rise label flex items-center gap-2" style={{ ["--i" as string]: 0 }}>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky" aria-hidden />
            {profile.currentRole} at {profile.company} · {profile.location.split(",")[0]}
          </p>

          <h1
            id="hero-title"
            className="rise mt-5 text-[clamp(2.75rem,7vw,5.6rem)] leading-[0.95] font-extrabold"
            style={{ ["--i" as string]: 1 }}
          >
            {profile.name}
          </h1>
          <p
            className="rise mt-3 font-display text-[clamp(1.35rem,2.6vw,2.1rem)] font-semibold text-accent"
            style={{ ["--i" as string]: 2 }}
          >
            {profile.headline}
          </p>
          <p
            className="rise mt-5 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
            style={{ ["--i" as string]: 3 }}
          >
            {profile.tagline}
          </p>

          <ul className="rise mt-7 flex flex-wrap gap-2" style={{ ["--i" as string]: 4 }} aria-label="Highlights">
            {profile.proof.map((p) => (
              <li key={p} className="chip">
                {p}
              </li>
            ))}
          </ul>

          <div className="rise mt-9 flex flex-wrap gap-2.5" style={{ ["--i" as string]: 5 }}>
            <a href="#work" className="btn btn-primary btn-sm">
              See my work <ArrowDown className="h-4 w-4" />
            </a>
            {resumes.map((r) => (
              <a key={r.href} href={r.href} download className="btn btn-ghost btn-sm">
                <Download className="h-4 w-4" /> {r.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual relative">
          <div className="relative h-[240px] sm:h-[320px] md:h-[420px] lg:h-[min(72vh,640px)]">
            <HeroVisual poster={<HeroPoster className="h-full w-full" />} />
          </div>
          <ol
            className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[0.7rem] tracking-wider text-muted uppercase"
            aria-label="Pipeline stages in the diagram"
          >
            {STAGES.map((s, i) => (
              <li key={s.key} className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${legendColor[s.kind]}`} aria-hidden />
                {s.label}
                {i < STAGES.length - 1 && (
                  <span aria-hidden className="text-faint">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-1 text-center text-xs text-faint">
            Data in, a model in the middle, and code checking its output before anything ships.
          </p>
        </div>
      </div>
    </section>
  );
}
