import { contact, profile, resumes } from "@/content/site";
import SectionHeader from "./ui/SectionHeader";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone } from "./ui/Icons";

const rows = [
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false },
  { icon: Phone, label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref, external: false },
  { icon: Linkedin, label: "LinkedIn", value: contact.linkedinLabel, href: contact.linkedin, external: true },
  { icon: Github, label: "GitHub", value: contact.githubLabel, href: contact.github, external: true },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-line py-24 md:py-32"
    >
      <div
        aria-hidden
        className="absolute bottom-[-30%] left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader index="06" eyebrow="Contact" id="contact-title" title="Let's talk." />

        <div className="grid grid-cols-1 gap-12 md:ml-[9rem] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="reveal @container min-w-0">
            {/* Sized to the column (cqi), so the address always fits on one line next to its card. */}
            <a
              href={`mailto:${contact.email}`}
              className="group inline-flex max-w-full items-center gap-[0.3em] font-display text-[clamp(1rem,5.4cqi,2.9rem)] leading-tight font-bold whitespace-nowrap hover:text-accent"
            >
              {contact.email}
              <ArrowUpRight className="h-[0.8em] w-[0.8em] shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Hiring for backend or applied-AI work? Email is the fastest way to reach me. Both resumes are below.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {resumes.map((r, i) => (
                <a key={r.href} href={r.href} download className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`}>
                  <Download className="h-4 w-4" /> {r.label}
                </a>
              ))}
            </div>
            <p className="mt-8 flex items-center gap-2 text-muted">
              <MapPin className="h-4 w-4" /> {profile.location}
            </p>
          </div>

          <ul className="reveal divide-y divide-line rounded-3xl border border-line bg-ink-2">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-surface md:px-6"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-strong text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="label block">{label}</span>
                    <span className="mt-0.5 block truncate text-paper group-hover:text-accent">{value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent" />
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
