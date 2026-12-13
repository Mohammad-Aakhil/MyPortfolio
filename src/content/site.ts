// Single source for identity, contact and SEO copy.
// Facts come from Job-Hunt/masters/*.json; do not add claims here that are not there.

export const SITE_URL = "https://my-portfolio-kappa-vert-85.vercel.app";

export const profile = {
  name: "Mohammad Aakhil",
  headline: "Backend & Applied AI Engineer",
  tagline:
    "I build Python backends and production LLM features, and I measure them before they ship.",
  currentRole: "Full Stack Developer",
  company: "IgniteLegends",
  location: "Hyderabad, India",
  proof: [
    "LLM features live in production",
    "Chrome extension · 12 ATS adapters",
    "Python · FastAPI · PostgreSQL · AWS",
  ],
} as const;

export const contact = {
  email: "aakhilmohammad65@gmail.com",
  phoneDisplay: "+91 99637 86464",
  phoneHref: "tel:+919963786464",
  linkedin: "https://www.linkedin.com/in/mohammad-aakhil-68533a291",
  linkedinLabel: "linkedin.com/in/mohammad-aakhil-68533a291",
  github: "https://github.com/Mohammad-Aakhil",
  githubLabel: "github.com/Mohammad-Aakhil",
  githubRepos: "https://github.com/Mohammad-Aakhil?tab=repositories",
} as const;

export const resumes = [
  {
    label: "Resume · Backend",
    href: "/resume/Mohammad_Aakhil_Backend_Software_Engineer_Resume.pdf",
  },
  {
    label: "Resume · Applied AI",
    href: "/resume/Mohammad_Aakhil_Applied_AI_Engineer_Resume.pdf",
  },
] as const;

export const seo = {
  title: `${profile.name} · ${profile.headline}`,
  description:
    "Backend and applied-AI engineer in Hyderabad. Python, FastAPI, PostgreSQL, Redis and AWS; LLM features on AWS Bedrock that are validated in code and measured on labelled data before they ship.",
} as const;

export const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#mca-projects", label: "MCA Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
