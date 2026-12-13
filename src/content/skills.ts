// Tech stack grouped by category. "used" lists where each tool was actually used,
// taken from the masters, the proof-of-work research and the MCA repos.

export type IconKey =
  | "python" | "fastapi" | "postgresql" | "redis"
  | "aws" | "cognito" | "s3" | "cloudformation" | "githubactions" | "docker" | "git" | "linux"
  | "bedrock" | "claude" | "ollama" | "mcp"
  | "nextjs" | "react" | "typescript" | "tailwind" | "chrome"
  | "rust" | "tauri" | "playwright";

export type Skill = { name: string; icon: IconKey; used: string[] };
export type SkillCategory = { id: string; label: string; blurb: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend & Data",
    blurb: "APIs, ingestion, search and caching",
    skills: [
      { name: "Python", icon: "python", used: ["JAOS backend services and ingestion", "Job-feed pipeline and the MCP server", "All three MCA projects"] },
      { name: "FastAPI", icon: "fastapi", used: ["JAOS APIs, including the extension's AI field-mapping endpoint", "Internship e-commerce backend", "RagGPT, Interview Prep and FitCoach"] },
      { name: "PostgreSQL", icon: "postgresql", used: ["JAOS full-text search on a GIN expression index", "Fetch configuration moved from YAML into the database", "Internship e-commerce backend with Alembic migrations"] },
      { name: "Redis", icon: "redis", used: ["JAOS sorted-set job feeds and a shared search cache", "Usage quotas for the AI features"] },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    blurb: "AWS, infrastructure as code and CI",
    skills: [
      { name: "AWS", icon: "aws", used: ["JAOS and Resume Groomer on ECS, RDS, S3, Cognito and CloudWatch"] },
      { name: "Cognito", icon: "cognito", used: ["Moved JAOS onto its own user pool; a reversible script migrated 26 dev accounts", "Internship: debugged the platform's login flow"] },
      { name: "S3", icon: "s3", used: ["Presigned delivery between JAOS and Resume Groomer"] },
      { name: "CloudFormation", icon: "cloudformation", used: ["The JAOS Cognito pool stack", "Hardened prod deploy templates; fixed blockers on a 98-resource stack"] },
      { name: "GitHub Actions", icon: "githubactions", used: ["Prod deploys with OIDC trust scoped to main and prod", "CI for the MCA projects"] },
      { name: "Docker", icon: "docker", used: ["JAOS and Resume Groomer ship as containers on ECS", "RagGPT's Docker Compose setup"] },
      { name: "Git", icon: "git", used: ["Reviewed pull requests with tests and design notes", "Meet-to-Code runs coding agents in isolated git worktrees"] },
      { name: "Linux", icon: "linux", used: ["Container images, CI runners and day-to-day shell tooling"] },
    ],
  },
  {
    id: "ai",
    label: "AI & LLM",
    blurb: "Production LLM features and agent tooling",
    skills: [
      { name: "AWS Bedrock", icon: "bedrock", used: ["Ask AI and AI job search (Converse API, Qwen3)", "Extension field mapping with Claude Haiku"] },
      { name: "Claude (Anthropic)", icon: "claude", used: ["Claude Haiku on Bedrock for extension field mapping", "Claude Code skills that package team workflows"] },
      { name: "Ollama", icon: "ollama", used: ["Benchmarked local LLMs for meeting-task extraction (qwen3:8b found 15 of 16 tasks)"] },
      { name: "MCP", icon: "mcp", used: ["Zoho Cliq MCP server: Python, FastMCP, OAuth, 9 tools"] },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Extensions",
    blurb: "Product screens and browser automation",
    skills: [
      { name: "Next.js", icon: "nextjs", used: ["JAOS Ask AI screens: answer card and eligibility pills on job cards", "This site"] },
      { name: "React", icon: "react", used: ["JAOS feature screens", "Meet-to-Code desktop UI", "RagGPT (React 19) and Interview Prep (React 18)"] },
      { name: "TypeScript", icon: "typescript", used: ["JAOS frontend and the Meet-to-Code UI", "This site"] },
      { name: "Tailwind CSS", icon: "tailwind", used: ["RagGPT, Interview Prep and FitCoach", "This site"] },
      { name: "Chrome extensions", icon: "chrome", used: ["Manifest V3 autofill engine with 12 ATS adapters, on the Chrome Web Store"] },
    ],
  },
  {
    id: "desktop",
    label: "Desktop & Automation",
    blurb: "Native apps and browser tooling",
    skills: [
      { name: "Rust", icon: "rust", used: ["Meet-to-Code core"] },
      { name: "Tauri", icon: "tauri", used: ["Meet-to-Code desktop app (Tauri 2)"] },
      { name: "Playwright", icon: "playwright", used: ["ATS adapter research with Playwright MCP", "RagGPT's docs screenshot tool"] },
    ],
  },
];
