// Professional work cards: problem -> what I built -> result.
// Every number is from the masters, the proof-of-work research or the interview-prep
// "Numbers to remember" sections, with the safe wording from each doc's "Limits and traps".
// Public site rules: no client or candidate names, internal IDs, quotas, costs or vulnerability details.

export type Metric = {
  value: string;
  label: string;
  /** Short qualifier shown as a tag, e.g. "dev" when a figure was not measured in production. */
  note?: string;
};

export type WorkItem = {
  id: string;
  kicker: string;
  title: string;
  status?: string;
  problem: string;
  built: string[];
  results: Metric[];
  resultNote?: string;
  stack: string[];
  link?: { href: string; label: string };
};

export const work: WorkItem[] = [
  {
    id: "jaos-backend",
    kicker: "IgniteLegends · JAOS",
    title: "Job platform backend: ingestion, search and ranking",
    problem:
      "A job platform pulls postings from third-party APIs every hour. It has to store every one, survive API version changes, and keep search fast as the table grows.",
    built: [
      "Owned and extended the ingestion pipeline: a version-aware layer so each source switches API version through configuration, and fetch configuration moved from YAML into PostgreSQL with pause controls, parity-checked before cutover.",
      "Replaced trigram scans over job descriptions with PostgreSQL full-text search on a GIN expression index, and trimmed job-list payloads.",
      "Built an 11-domain job classifier, and replaced the LLM-scored parts of the match score with a deterministic scorer and Redis sorted-set feeds.",
    ],
    results: [
      { value: "6,128 → 0", label: "jobs fetched vs stored in 17 runs: traced to an ORM / migration mismatch and fixed", note: "dev, pre-rollout" },
      { value: "24 s", label: "cold search removed by moving it onto a full-text index", note: "dev" },
      { value: "~145 → ~25 KB", label: "job-list payload per page" },
      { value: "1,020", label: "jobs moved out of “unclassified” in an A/B over ~80,000 jobs" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "SQLAlchemy", "Alembic"],
  },
  {
    id: "ai-features",
    kicker: "IgniteLegends · JAOS",
    title: "Production LLM features: Ask AI and AI job search",
    status: "Live in production since late Nov 2026",
    problem:
      "Recruiters need to know quickly whether a candidate fits a job and is eligible to apply, and users want to search in plain English, without a model making decisions it shouldn't make.",
    built: [
      "Ask AI: eligibility (citizenship, sponsorship, clearance) is decided in code from the candidate's own answers; the LLM judges fit and verifies regex-flagged restrictions.",
      "AI job search turns “remote python jobs over $150k” into feed filters. The model only reads; code checks every value against closed vocabularies, and a rules reader answers when the model is slow or down.",
      "The Bedrock client (Converse API) behind both: per-role models picked by benchmark, a 25-second budget with a code-only fallback, per-account rate limits, concurrency caps, a 7-day answer cache and Redis usage quotas.",
      "Also benchmarked local LLMs on the company's GPU servers for meeting-task extraction: qwen3:8b found 15 of 16 tasks with none invented, 10–15× faster than 30B+ models.",
    ],
    results: [
      { value: "103 → 54", label: "unsuitable jobs reaching recruiters, of 118 labelled audit cases" },
      { value: "95% → 77%", label: "good-job recall: a trade-off we chose" },
      { value: "88 / 94", label: "exact on a hand-labelled search set, p95 1.8 s", note: "offline eval" },
      { value: "31 / 31", label: "real restriction flags confirmed by the model" },
    ],
    resultNote:
      "Model output is requested as JSON and validated in code; deterministic rules own the decisions a model must not make.",
    stack: ["AWS Bedrock", "Qwen3", "Claude", "Python", "FastAPI", "Redis", "Next.js"],
  },
  {
    id: "chrome-extension",
    kicker: "IgniteLegends · JAOS",
    title: "Chrome autofill extension for 12 applicant-tracking systems",
    problem:
      "Job applications live on dozens of applicant-tracking systems, each with its own widgets, iframes and multi-step flows, so a generic form filler breaks on most of them.",
    built: [
      "A Manifest V3 engine: a field scanner (including Shadow DOM), a mapper, a widget-aware filler for React-select, ARIA comboboxes, radios and file uploads, and a step orchestrator.",
      "12 ATS adapters, including Workday, Oracle Cloud HCM, iCIMS, Greenhouse and Lever; other portals fall back to the generic engine.",
      "Rules first, LLM second: known profile fields fill with no model call; the rest go to a FastAPI endpoint using Claude Haiku on Bedrock with per-ATS prompts and confidence filtering. The user reviews every step and submits.",
    ],
    results: [
      { value: "12", label: "dedicated ATS adapters" },
      { value: "20", label: "ATS platforms matched, with a generic fallback for the rest" },
      { value: "Live", label: "published on the Chrome Web Store" },
    ],
    stack: ["JavaScript (MV3)", "Chrome APIs", "FastAPI", "AWS Bedrock", "Claude Haiku"],
    link: {
      href: "https://chromewebstore.google.com/detail/jaos-extension/idammngjpdefdbcjlpbnikhhaolfpmjp",
      label: "Chrome Web Store listing",
    },
  },
  {
    id: "meet-to-code",
    kicker: "IgniteLegends · internal",
    title: "Meet-to-Code",
    status: "Internal product · in progress",
    problem:
      "Engineering meetings produce tasks, and turning them into reviewed code is manual follow-up work.",
    built: [
      "Leading the V1 build of an internal IgniteLegends desktop app (in progress) that turns recorded engineering meetings into reviewed coding tasks: local transcription, LLM task extraction, and coding agents working in isolated git worktrees.",
    ],
    results: [{ value: "470+", label: "automated tests" }],
    stack: ["Rust", "Tauri 2", "React", "TypeScript"],
  },
  {
    id: "job-feed",
    kicker: "IgniteLegends · recruiting ops",
    title: "Daily job-feed pipeline for recruiters",
    problem:
      "Recruiters need a fresh, relevant job list for every candidate each morning, pulled from a paid job API, without wasted requests or jobs a candidate can't apply to.",
    built: [
      "A Python batch pipeline I run each morning: it fetches shared queries once and fans them out to every candidate on them, then ranks and writes one list per candidate.",
      "Data-quality guards: catches non-US jobs the API mislabelled as US, and holds back citizenship, clearance and no-sponsorship roles from visa-holder candidates. A 19-case regression suite is built from real bugs.",
      "Kept it running through a breaking API version change with a translation shim instead of rewriting every script, plus a reconcile step that checks the day's roster against the files produced.",
    ],
    results: [
      { value: "~3,000", label: "per-candidate job files over 146 run days" },
      { value: "~189,000", label: "job listings delivered to recruiters" },
      { value: "~33–40%", label: "fewer API fetches from query dedup, depending on the roster" },
      { value: "~27,000", label: "ineligible listings held back by the filters" },
    ],
    stack: ["Python", "REST APIs", "Claude Code skills"],
  },
  {
    id: "mcp-server",
    kicker: "IgniteLegends · AI tooling",
    title: "MCP server and Claude Code skills",
    problem:
      "Sending daily files and messages to colleagues in Zoho Cliq was repetitive manual work, and AI agents had no way to do it.",
    built: [
      "An MCP server in Python (FastMCP) with 9 tools for direct messages, channel messages, file uploads and reading chats, using OAuth with separate read and write tokens.",
      "Four Claude Code skills that package team workflows: the daily job-file dispatch, feed-relevance checks, application audits and resume formatting.",
    ],
    results: [
      { value: "9", label: "MCP tools (3 write, 6 read)" },
      { value: "1,900+", label: "file-upload calls over 80 days (lower bound, from tool logs)" },
      { value: "4", label: "Claude Code skills for team workflows" },
    ],
    stack: ["Python", "FastMCP", "OAuth 2.0", "MCP", "Claude Code"],
  },
];
