import { education } from "@/content/experience";
import SectionHeader from "./ui/SectionHeader";

const principles = [
  {
    title: "Root cause before fix",
    body: "Vague reports like “jobs are going missing” end with evidence, a fix and a test, such as tracing 6,128 fetched jobs that were never stored.",
  },
  {
    title: "Rules first, model second",
    body: "Code owns the decisions a model must not make: eligibility, filters, known form fields. The LLM handles what's left, and its output is validated.",
  },
  {
    title: "Measure, then ship",
    body: "Prompt and model changes are checked on labelled data first, and the trade-offs are stated, not hidden.",
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <SectionHeader index="01" eyebrow="About" id="about-title" title="Backend first, with AI where it earns its place." />

      <div className="md:ml-[9rem]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="reveal space-y-5 text-lg leading-relaxed text-paper/90">
            <p>
              I&apos;m a Full Stack Developer at IgniteLegends, an early-stage SaaS startup in Hyderabad. Most of my work
              is backend on <strong className="text-paper">JAOS</strong>, a job search and application platform:
              ingestion from third-party APIs, search and ranking, auth and service boundaries on AWS, and the LLM
              features built on AWS Bedrock.
            </p>
            <p>
              I also built the JAOS Chrome extension, which fills job applications on 12 applicant-tracking systems,
              and I&apos;m leading the V1 build of an internal desktop app in Rust and Tauri.
            </p>
            <p className="text-muted">
              I use Claude Code, Codex and MCP as an engineering multiplier: I&apos;ve written an MCP server and Claude
              Code skills for my team&apos;s daily workflows, and I benchmark models before choosing one.
            </p>
          </div>

          <div className="space-y-4">
            {principles.map((p, i) => (
              <div key={p.title} className="reveal rounded-2xl border border-line bg-ink-2 p-5">
                <p className="label">
                  <span className="text-accent">0{i + 1}</span> · principle
                </p>
                <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="reveal lg:col-span-2">
            <p className="label mb-4">Education</p>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {education.map((e) => (
                <li key={e.degree} className="flex items-start justify-between gap-4 rounded-2xl border border-line p-5">
                  <div>
                    <p className="font-display text-lg font-semibold">{e.degree}</p>
                    <p className="mt-1 text-sm text-muted">
                      {e.school} · {e.dates}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-sm text-accent">{e.grade}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
