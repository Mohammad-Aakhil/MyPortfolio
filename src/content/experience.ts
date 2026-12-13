// Roles, dates and bullets from Job-Hunt/masters/*.json, reworded only where the
// interview-prep "Limits and traps" sections require it (dev-only figures, 11 domains, jobs not titles).

export type Role = {
  title: string;
  company: string;
  location: string;
  dates: string;
  context?: string;
  groups: { label?: string; bullets: string[] }[];
};

export const roles: Role[] = [
  {
    title: "Full Stack Developer",
    company: "IgniteLegends",
    location: "Hyderabad, India",
    dates: "Feb 2026 – Present",
    context:
      "JAOS (job search and application platform) and Resume Groomer (AI resume tailoring), at an early-stage SaaS startup.",
    groups: [
      {
        label: "Ingestion and search",
        bullets: [
          "Built a version-aware ingestion layer for third-party job APIs, so each source switches API version through configuration, with no code deploy.",
          "Traced silent data loss in dev, before the prod rollout (17 runs fetched 6,128 jobs and stored none), and fixed a constraint that dropped 3.5% of records.",
          "Removed a 24-second cold search (measured in dev) with PostgreSQL full-text search on a GIN expression index.",
        ],
      },
      {
        label: "Services, auth and reliability",
        bullets: [
          "Designed the JAOS ↔ Resume Groomer service boundary in both codebases: short-lived signed grants, idempotent retries, cross-product data erasure and presigned S3 delivery.",
          "Moved JAOS onto its own Cognito user pool with CloudFormation; a dry-run-first, reversible script moved 26 dev accounts with their roles.",
          "Cut resume-tailoring failures from 12.7% to 0.93% in dev with transient-aware retries, idempotent replays and webhook recovery.",
          "Hardened production deploys (GitHub Actions OIDC scoped to main and prod, least-privilege IAM) and fixed the deploy blockers on Resume Groomer's 98-resource production stack.",
        ],
      },
      {
        label: "AI features and extension",
        bullets: [
          "Built Ask AI and natural-language job search on AWS Bedrock, live in production since late November 2026.",
          "Built the JAOS Chrome extension: an autofill engine with 12 ATS adapters, published on the Chrome Web Store.",
        ],
      },
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company: "IgniteLegends",
    location: "Hyderabad, India",
    dates: "Aug 2025 – Jan 2026",
    groups: [
      {
        bullets: [
          "Built a FastAPI e-commerce backend on PostgreSQL with SQLAlchemy, Alembic migrations and JWT access and refresh tokens, including role-based access and orders stored as immutable snapshots.",
          "Debugged the company platform's login flow across AWS Cognito and local authentication.",
        ],
      },
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Akkineni Nageswara Rao College, Gudivada",
    dates: "2024 – 2026",
    grade: "CGPA 8.9 / 10",
  },
  {
    degree: "BSc, Mathematics, Statistics and Computer Science",
    school: "Akkineni Nageswara Rao College, Gudivada",
    dates: "2020 – 2023",
    grade: "CGPA 8.0 / 10",
  },
] as const;
