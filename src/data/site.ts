export const site = {
  name: "Wasif Ali",
  role: "Senior Full Stack Engineer",
  headline: "Senior Full Stack Engineer — MERN, SaaS & Performance",
  description:
    "Wasif Ali is a senior full stack engineer with 3.5 years on the MERN stack (MongoDB, Express, React, Node.js) and Next.js, building fast, observable SaaS products with Redis, BullMQ, OpenTelemetry and CI/CD.",
  email: "wasifaliwasif7869@gmail.com",
  phone: "+923072684137",
  phoneDisplay: "+92 307 2684137",
  github: "https://github.com/WasifAliWasif7869",
  linkedin: "https://www.linkedin.com/in/wasif-ali-wasif",
  resume: "/Wasif-Ali-Resume.pdf",
  locale: "en_US",
};

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "Spark AI",
    period: "Dec 2024 — Present",
    duration: "2 years",
    summary:
      "Senior engineer on Prompt Privacy, a multi-tenant AI privacy and governance SaaS. Top committer on the frontend platform (3,600+ commits) and owner of the shared component library.",
    points: [
      "Set up the pnpm workspaces monorepo that unified the user and admin portals, removing duplicated code and work between the two apps.",
      "Extracted 5 shared packages into a versioned library (Changesets + Storybook + GitLab release pipeline) consumed by both portals.",
      "Upgraded to Next.js 16 / React 19 and TypeScript 7, and replaced ESLint with oxlint for much faster checks on every push.",
      "Shipped streaming AI chat, voice mode, agent studio and data-governance modules used by enterprise tenants.",
    ],
  },
  {
    role: "Freelance Full Stack Developer",
    company: "Self-employed",
    period: "2023 — 2024",
    duration: "1.5 years",
    summary:
      "Delivered MERN applications end to end for clients — from data model and REST API to deployment and handover.",
    points: [
      "Built React and Next.js frontends on Node.js / Express APIs backed by MongoDB.",
      "Owned hosting, CI pipelines and production support for client projects.",
    ],
  },
];

export const skills = [
  {
    title: "MERN & TypeScript",
    items: ["MongoDB", "Mongoose", "Express 5", "React 19", "Next.js 16", "Node.js", "TypeScript", "Zod"],
  },
  {
    title: "Queues, Caching & Realtime",
    items: ["Redis", "BullMQ", "Socket.IO", "Redis Pub/Sub", "Rate limiting", "SSE streaming"],
  },
  {
    title: "Observability",
    items: ["OpenTelemetry", "Grafana", "Prometheus", "Loki", "Tempo", "Grafana Faro", "pino"],
  },
  {
    title: "CI/CD & Cloud",
    items: ["GitHub Actions", "GitLab CI", "Docker", "AWS EC2", "Self-hosted deployments", "Nginx", "Caddy", "Cloudflare R2 & Workers"],
  },
  {
    title: "AI Engineering",
    items: ["Claude Code", "Codex", "Cursor", "Agentic workflows", "RAG", "Qdrant", "LLM streaming", "Prompt design"],
  },
  {
    title: "Quality",
    items: ["Playwright", "Vitest", "ESLint", "oxlint", "Biome", "Storybook", "Core Web Vitals"],
  },
];

export const strengths = [
  {
    title: "Performance first",
    text: "Bundle budgets measured per route, lazy-loaded heavy viewers, virtualised lists, Web Workers for hashing and parsing, and slow work moved off the request path into queues.",
  },
  {
    title: "SaaS fundamentals",
    text: "Multi-tenancy, role-based access, Stripe subscriptions with idempotent webhooks, plan-based quotas, session limits, audit logs and admin portals.",
  },
  {
    title: "Production visibility",
    text: "Traces that follow a request from the browser through the API into background jobs, with metrics and logs correlated in Grafana.",
  },
  {
    title: "AI-driven engineering",
    text: "I ship with Claude Code daily — project-specific skills, review agents and CLAUDE.md house rules — while owning every line through typecheck, lint and tests.",
  },
];
