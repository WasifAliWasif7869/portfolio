import type { ImageMetadata } from "astro";
import cvDesktopLight from "../assets/projects/cloudvault/light/desktop.png";
import cvLandingLight from "../assets/projects/cloudvault/light/landing.png";
import cvSigninLight from "../assets/projects/cloudvault/light/signin.png";
import cvWorkspaceLight from "../assets/projects/cloudvault/light/workspace.png";
import cvAnalytics from "../assets/projects/cloudvault/analytics.png";
import cvChat from "../assets/projects/cloudvault/chat.png";
import cvDesktop from "../assets/projects/cloudvault/desktop.png";
import cvFiles from "../assets/projects/cloudvault/files.png";
import cvLanding from "../assets/projects/cloudvault/landing.png";
import cvRbi from "../assets/projects/cloudvault/rbi.png";
import cvSearch from "../assets/projects/cloudvault/smart-search.png";
import cvSignin from "../assets/projects/cloudvault/signin.png";
import cvWorkspace from "../assets/projects/cloudvault/workspace.png";
import ppAccountLight from "../assets/projects/promptprivacy/light/account-overview.png";
import ppAgentsLight from "../assets/projects/promptprivacy/light/agent-marketplace.png";
import ppAlertsLight from "../assets/projects/promptprivacy/light/observability.png";
import ppChatLight from "../assets/projects/promptprivacy/light/chat.png";
import ppLoginLight from "../assets/projects/promptprivacy/light/login.png";
import ppLogsLight from "../assets/projects/promptprivacy/light/logs.png";
import ppRolesLight from "../assets/projects/promptprivacy/light/roles.png";
import ppAccount from "../assets/projects/promptprivacy/account-overview.png";
import ppAgents from "../assets/projects/promptprivacy/agent-marketplace.png";
import ppChat from "../assets/projects/promptprivacy/chat.png";
import ppLogin from "../assets/projects/promptprivacy/login.png";
import ppLogs from "../assets/projects/promptprivacy/logs.png";
import ppAlerts from "../assets/projects/promptprivacy/observability.png";
import ppRoles from "../assets/projects/promptprivacy/roles.png";
import ssAuditLight from "../assets/projects/stocksync/light/audit.png";
import ssCatalogLight from "../assets/projects/stocksync/light/catalog.png";
import ssDashboardLight from "../assets/projects/stocksync/light/dashboard.png";
import ssLoginLight from "../assets/projects/stocksync/light/login.png";
import ssProductsLight from "../assets/projects/stocksync/light/products.png";
import ssProfitLight from "../assets/projects/stocksync/light/profit.png";
import ssRolesLight from "../assets/projects/stocksync/light/roles.png";
import ssSalesLight from "../assets/projects/stocksync/light/sales.png";
import ssStorefrontLight from "../assets/projects/stocksync/light/storefront.png";
import ssAudit from "../assets/projects/stocksync/audit.png";
import ssCatalog from "../assets/projects/stocksync/catalog.png";
import ssDashboard from "../assets/projects/stocksync/dashboard.png";
import ssLogin from "../assets/projects/stocksync/login.png";
import ssProducts from "../assets/projects/stocksync/products.png";
import ssProfit from "../assets/projects/stocksync/profit.png";
import ssRoles from "../assets/projects/stocksync/roles.png";
import ssSales from "../assets/projects/stocksync/sales.png";
import ssStorefront from "../assets/projects/stocksync/storefront.png";

export type Shot = { src: ImageMetadata; light?: ImageMetadata; alt: string; caption: string; url: string; signedIn: boolean };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  role: string;
  period: string;
  repo?: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  screens: [Shot, ...Shot[]];
  stats: { value: string; label: string }[];
  features: string[];
  contributions: { title: string; text: string }[];
  architecture: { title: string; points: string[] }[];
  stack: { group: string; items: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "prompt-privacy",
    name: "Prompt Privacy",
    kind: "Production SaaS · Spark AI",
    role: "Senior Software Engineer — frontend platform lead",
    period: "Dec 2024 — Present",
    tagline:
      "A multi-tenant AI privacy and governance platform. Teams chat with ChatGPT, Claude, Gemini and more while sensitive data stays encrypted and under policy.",
    seoTitle: "Prompt Privacy — Multi-tenant AI Privacy SaaS | Wasif Ali",
    seoDescription:
      "Case study: how Wasif Ali built the Prompt Privacy frontend platform — a pnpm monorepo for the user and admin portals, shared @pp/* packages, Next.js 16 and TypeScript 7 upgrades, and streaming AI chat for a multi-tenant AI governance SaaS.",
    screens: [
      { src: ppChat, light: ppChatLight, url: "console.promptprivacy.com/chat/assistant", signedIn: true, caption: "Private AI chat across multiple LLMs — history blurred for privacy", alt: "Prompt Privacy chat screen with model picker, voice input and a blurred conversation history" },
      { src: ppAccount, light: ppAccountLight, url: "console.promptprivacy.com/account/overview", signedIn: true, caption: "Tenant admin overview — licensed users, token usage and engagement", alt: "Prompt Privacy account overview with licensed users, tokens used, token usage chart and engagement stats" },
      { src: ppAgents, light: ppAgentsLight, url: "console.promptprivacy.com/agent-studio/agent-marketplace", signedIn: true, caption: "Agent Studio marketplace — browse and subscribe to AI agents", alt: "Prompt Privacy agent marketplace listing brainstorming, business intelligence, code and media agents" },
      { src: ppRoles, light: ppRolesLight, url: "console.promptprivacy.com/account/iam/users/manage-roles", signedIn: true, caption: "IAM — default and custom roles per tenant", alt: "Prompt Privacy manage roles screen listing default roles and custom roles" },
      { src: ppLogs, light: ppLogsLight, url: "console.promptprivacy.com/account/logs", signedIn: true, caption: "Audit logs with level, type and outcome — identifiers blurred", alt: "Prompt Privacy logs table with level, date, type and action columns; IDs and descriptions blurred" },
      { src: ppAlerts, light: ppAlertsLight, url: "console.promptprivacy.com/observability/alerts/list", signedIn: true, caption: "Observability — security alerts by IP, domain, anomaly and vulnerability", alt: "Prompt Privacy observability alerts list with alert IDs, priority and status" },
      { src: ppLogin, light: ppLoginLight, url: "console.promptprivacy.com/auth/login", signedIn: false, caption: "Sign in with email, Google or Microsoft", alt: "Prompt Privacy sign-in page with Google and Microsoft single sign-on" },
    ],
    stats: [
      { value: "3,600+", label: "commits — top contributor" },
      { value: "2", label: "portals: user + admin" },
      { value: "4", label: "locales via next-intl" },
      { value: "5", label: "shared packages published" },
    ],
    features: [
      "Private AI chat across multiple LLMs with streamed responses, artifacts and file attachments",
      "Voice mode with live transcription, playback visualisation and downloadable transcripts",
      "Agent Studio and Prompt Studio — build, share and subscribe to agents and prompts in a marketplace",
      "Cognitive storage: vectorised company documents for retrieval-augmented answers",
      "Data governance: scans and discovery, data retention, decoder rules, failed-file triage",
      "Risk management and CTEM: vendor assessments, CVE detections with device-specific remediation",
      "Team Hub messaging, connectors, people and role management, Stripe billing",
      "Admin portal: tenants, roles, marketplace catalogue, notifications and release notes",
    ],
    contributions: [
      {
        title: "Monorepo for both portals",
        text: "Set up the workspaces monorepo that brought the user and admin portals into one repo, then moved it to pnpm workspaces with a version catalog — one install, one toolchain, shared code instead of copy-paste.",
      },
      {
        title: "Shared packages",
        text: "Extracted @pp/components, hooks, utils, assets and messages into a versioned library with Changesets, Storybook and a GitLab release pipeline, published to a private registry and consumed by both portals. Fixes land once instead of twice.",
      },
      {
        title: "Modern Next.js and TypeScript",
        text: "Upgraded to Next.js 16 on Turbopack with React 19, migrated to TypeScript 7 (native Go compiler) with every strict flag, and replaced ESLint with oxlint — far faster typecheck and lint on every push.",
      },
      {
        title: "Streaming AI chat",
        text: "Built the chat stream end to end in the UI — incremental rendering, heartbeat events to keep long streams alive, optimistic updates for artifact versions, voice mode, and notifications when the tab is hidden.",
      },
      {
        title: "Performance",
        text: "Code-split heavy screens with SSR-off dynamic imports, tuned React Query stale times to cut repeat requests, and removed needless re-renders across chat and data tables.",
      },
      {
        title: "i18n hygiene",
        text: "Wrote a catalogue sync script for next-intl and removed 800 unused keys across all four locales.",
      },
    ],
    architecture: [
      {
        title: "Frontend",
        points: [
          "pnpm workspace monorepo: user portal, admin portal, shared packages, Playwright e2e",
          "Next.js 16 App Router + React 19, React Query for server state, Redux Toolkit for chat state, nuqs for URL state",
          "react-hook-form + Zod schemas with translated messages",
        ],
      },
      {
        title: "Backend (built by the backend team)",
        points: [
          "Django REST Framework with django-tenants — schema-per-tenant PostgreSQL",
          "pgvector for embeddings, Neo4j for conversation graphs",
          "Celery workers on a Redis broker, django-redis caching, Channels for realtime",
        ],
      },
      {
        title: "Delivery (team pipeline)",
        points: [
          "GitLab CI builds Docker images per environment: dev, UAT, prod and a white-label prod",
          "Migration stage runs before deploy; health checks roll back automatically on failure",
          "Static analysis jobs (typecheck, oxlint, React Doctor) published as Code Quality reports",
        ],
      },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js 16", "React 19", "TypeScript 7", "Tailwind CSS", "React Query", "Redux Toolkit", "next-intl"] },
      { group: "Backend (team)", items: ["Django REST", "PostgreSQL", "pgvector", "Neo4j", "Celery", "Redis"] },
      { group: "Ops", items: ["GitLab CI/CD", "Docker", "Google Cloud", "OpenTelemetry", "Grafana Tempo"] },
      { group: "Quality", items: ["Playwright", "Vitest", "oxlint", "Storybook", "Husky"] },
    ],
  },
  {
    slug: "cloud-vault",
    name: "CloudVault",
    kind: "Personal project · my most complex build",
    role: "Sole engineer — design, backend, frontend, infrastructure",
    period: "2026",
    repo: "https://github.com/WasifAliWasif7869/cloud-vault",
    tagline:
      "A cloud file vault that runs as a desktop in the browser — resumable uploads, adaptive HLS video, Google Drive sync, semantic search and an AI assistant that can read your files.",
    seoTitle: "CloudVault — MERN Cloud Storage with BullMQ, Redis & AI Search | Wasif Ali",
    seoDescription:
      "Case study: CloudVault, a MERN-stack cloud vault built solo by Wasif Ali with Express 5, MongoDB, Redis, 16 BullMQ queues, Socket.IO, Qdrant semantic search, OpenTelemetry and Grafana observability.",
    screens: [
      { src: cvDesktop, light: cvDesktopLight, url: "cloud-vault-user.wasifali.net/my-files", signedIn: true, caption: "A desktop in the browser — Files, Browser, Smart Search, AI chat and Analytics as apps", alt: "CloudVault desktop with app icons for Files, Browser, Smart Search, Chat with AI, Analytics and Account Settings" },
      { src: cvFiles, url: "cloud-vault-user.wasifali.net/my-files", signedIn: true, caption: "Files app — uploads, video, audio and images with Google Drive in one place", alt: "CloudVault Files app maximized showing uploaded video, audio and image files" },
      { src: cvSearch, url: "cloud-vault-user.wasifali.net/my-files", signedIn: true, caption: "Smart Search — finds a video by what happens in it, with timestamps", alt: "CloudVault Smart Search showing a strong match for a bee collecting honey with scene timestamps and match reasons" },
      { src: cvChat, url: "cloud-vault-user.wasifali.net/my-files", signedIn: true, caption: "AI chat that reads your files — streamed answers with tables and file results", alt: "CloudVault Chat with AI showing a streamed answer with a suggested folder organization table" },
      { src: cvRbi, url: "cloud-vault-user.wasifali.net/my-files", signedIn: true, caption: "Remote browser isolation — Chrome in a per-user container, streamed over WebRTC", alt: "CloudVault Browser app streaming a remote Chrome session playing a YouTube video" },
      { src: cvAnalytics, url: "cloud-vault-user.wasifali.net/my-files", signedIn: true, caption: "Analytics — storage growth, ingestion, deduplication and headroom", alt: "CloudVault analytics with stored size, files added, ingestion chart and storage growth chart" },
      { src: cvLanding, light: cvLandingLight, url: "cloud-vault-user.wasifali.net", signedIn: false, caption: "Landing page", alt: "CloudVault landing page showing the file workspace with folders, images, video and audio files" },
      { src: cvWorkspace, light: cvWorkspaceLight, url: "cloud-vault-user.wasifali.net/#workspace", signedIn: false, caption: "A desktop, not a file list — windowed viewers and a background upload tray", alt: "CloudVault desktop workspace illustration with draggable windows and an upload tray" },
      { src: cvSignin, light: cvSigninLight, url: "cloud-vault-user.wasifali.net/auth/sign-in", signedIn: false, caption: "Sign in with Google or email — password sign-ins also need an emailed code", alt: "CloudVault sign-in page with Continue with Google and email sign-in" },
    ],
    stats: [
      { value: "16", label: "BullMQ queues" },
      { value: "390+", label: "commits, solo" },
      { value: "4", label: "HLS renditions per video" },
      { value: "3", label: "datastores: Mongo, Redis, Qdrant" },
    ],
    features: [
      "Resumable multipart uploads straight to Cloudflare R2 — only missing 5 MB parts are re-sent",
      "Adaptive HLS streaming (1080p → 144p), storyboard scrubbing and captions",
      "Google Drive sync with push webhooks, delta sync and mirroring into R2",
      "Smart Search: hybrid filename + semantic search across text, images, audio and video",
      "AI chat with tools — search files, generate images, explain storage — with provider fallback",
      "Remote browser isolation: a per-user Chrome container streamed over WebRTC",
      "Stripe plans with quotas, device limits, and an admin portal with queue monitoring and audit log",
      "Installable PWA with a GNOME-style desktop: dock, windows, notifications",
    ],
    contributions: [
      {
        title: "Queue-first backend",
        text: "Every slow task — thumbnails, checksums, media transcoding, embeddings, Drive sync, emails, cleanup — runs in BullMQ with retries, custom backoff on Drive 429s, idempotent job IDs from Stripe event IDs, delayed deletes cancelled on restore, and repeatable jobs for dedup and webhook renewal.",
      },
      {
        title: "Redis as the backbone",
        text: "One Redis serves hashed cookie sessions with sliding TTL, fixed-window rate limits per IP, session and email, daily AI quotas, a user cache, pub/sub settings fan-out and the Socket.IO adapter, so workers push live progress to the right user.",
      },
      {
        title: "Upload & media pipeline",
        text: "SHA-256 hashing in a Web Worker enables dedup and resumable uploads; a separate media worker runs a single FFmpeg pass per video (NVENC on GPU, libx264 fallback) and can burst to Modal GPUs.",
      },
      {
        title: "Full observability",
        text: "OpenTelemetry traces flow from the browser (Grafana Faro) through Express into BullMQ jobs via bullmq-otel; Prometheus metrics for HTTP latency and queue depth; pino logs carry trace IDs into Loki — all in Grafana.",
      },
      {
        title: "Semantic search & AI",
        text: "bge-m3 text and CLIP vision embeddings in Qdrant, merged with filename matches. The chat runs on Groq and falls back to OpenRouter on errors, 429s or slow first tokens.",
      },
      {
        title: "Security by default",
        text: "Emailed sign-in codes, plan-based device caps enforced on every request, admin step-up OTP, signed webhooks, and a Cloudflare Worker that authorises every media request at the edge.",
      },
    ],
    architecture: [
      {
        title: "Apps",
        points: [
          "Turborepo + pnpm monorepo: Next.js 16 web and admin apps, Express 5 API, shared Zod settings and UI packages",
          "Layered API: routes → Zod schema → thin controller → use-case, with typed AppError handling",
          "zustand window manager, React Query, virtualised lists, Web Workers for hashing and spreadsheet parsing",
        ],
      },
      {
        title: "Processes",
        points: [
          "API process with in-process BullMQ workers and Socket.IO",
          "Dedicated embed-worker and GPU-capable media-worker, scaled independently",
          "Cloudflare Worker CDN serving media from R2 with session checks",
        ],
      },
      {
        title: "Infrastructure",
        points: [
          "Docker Compose: MongoDB 8 replica set, Redis 8, Qdrant",
          "Monitoring profile: Prometheus, Loki, Tempo, Alloy, Grafana plus Mongo and Redis exporters",
          "Optional Modal GPU app for video encoding and model inference",
        ],
      },
    ],
    stack: [
      { group: "MERN", items: ["MongoDB 8", "Mongoose 9", "Express 5", "React 19", "Next.js 16", "Node.js 24"] },
      { group: "Async", items: ["Redis 8", "BullMQ", "Socket.IO", "Redis adapter"] },
      { group: "AI & media", items: ["Qdrant", "Transformers.js", "FFmpeg", "sharp", "mediasoup", "Groq"] },
      { group: "Ops", items: ["Docker", "OpenTelemetry", "Prometheus", "Grafana", "Cloudflare R2", "Stripe"] },
    ],
  },
  {
    slug: "stock-sync",
    name: "StockSync",
    kind: "Client side project · in production",
    role: "Sole engineer — built and deployed for a retail client",
    period: "2026",
    repo: "https://github.com/WasifAliWasif7869/stock-sync",
    tagline:
      "A lightweight ERP for small and medium businesses — inventory, sales, purchasing, ledgers and real profit reporting — running in production for a mobile-parts retailer as an installable, phone-first PWA.",
    seoTitle: "StockSync — Inventory & Sales ERP with Next.js, Prisma & PostgreSQL | Wasif Ali",
    seoDescription:
      "Case study: StockSync, a production inventory and sales ERP built by Wasif Ali with Next.js, Prisma and PostgreSQL — atomic stock movements, true COGS and profit, role-based permissions, a public catalog, PWA and GitHub Actions CI/CD.",
    screens: [
      { src: ssDashboard, light: ssDashboardLight, url: "localhost:3007/dashboard", signedIn: true, caption: "Admin dashboard — revenue, COGS, gross and net profit, receivables and payables", alt: "StockSync admin dashboard with revenue, cost of goods sold, profit, inventory value and revenue charts" },
      { src: ssProfit, light: ssProfitLight, url: "localhost:3007/dashboard/reports/profit", signedIn: true, caption: "Profit & loss report with margins and trend", alt: "StockSync profit and loss report showing revenue, COGS, expenses, net profit and margins with a trend chart" },
      { src: ssSales, light: ssSalesLight, url: "localhost:3007/dashboard/sales", signedIn: true, caption: "Sales with per-sale gross profit, payment status and invoices", alt: "StockSync sales list with totals, gross profit, amount due, payment status and invoice numbers" },
      { src: ssProducts, light: ssProductsLight, url: "localhost:3007/dashboard/products", signedIn: true, caption: "Product catalogue with cost, price and live stock status", alt: "StockSync products table with SKU, category, brand, cost, price and stock status" },
      { src: ssRoles, light: ssRolesLight, url: "localhost:3007/dashboard/users", signedIn: true, caption: "Role-based access control — granular permissions per role", alt: "StockSync roles and permissions screen listing granular permissions for the admin role" },
      { src: ssAudit, light: ssAuditLight, url: "localhost:3007/dashboard/audit", signedIn: true, caption: "Append-only audit log of who changed what", alt: "StockSync audit log listing sign-ins, user creation and expenses with user, action and entity" },
      { src: ssStorefront, light: ssStorefrontLight, url: "localhost:3007", signedIn: false, caption: "Public storefront", alt: "StockSync public storefront with product, category and brand counts and shop-by-category links" },
      { src: ssCatalog, light: ssCatalogLight, url: "localhost:3007/products", signedIn: false, caption: "Public catalogue — prices reserved for signed-in shop keepers", alt: "StockSync public product catalogue with category tree, brand and availability filters" },
      { src: ssLogin, light: ssLoginLight, url: "localhost:3007/login", signedIn: false, caption: "Admin sign-in", alt: "StockSync sign-in page" },
    ],
    stats: [
      { value: "28", label: "data models (Prisma)" },
      { value: "20+", label: "business modules" },
      { value: "174", label: "products live in production" },
      { value: "1", label: "push to deploy" },
    ],
    features: [
      "Products and inventory with multi-level categories, brands, images and a full stock-movement trail",
      "Purchases and sales that move stock atomically and snapshot cost at the moment of sale",
      "True COGS, gross profit and net profit, with expenses feeding the profit statement",
      "Customer and vendor ledgers with running outstanding balances",
      "Printable / PDF invoices, payments that re-sync every related document",
      "Per-branch stock and inter-branch transfers",
      "Reports for sales, purchases, P&L, inventory, customers and vendors — date ranges, CSV export, print view",
      "Public catalog, granular roles & permissions, audit log and an integration API",
    ],
    contributions: [
      {
        title: "Correct money, every time",
        text: "Stock and ledger changes run inside Prisma transactions, and amounts use decimal arithmetic, so a sale can never move stock without its ledger entry or lose cents to floating point.",
      },
      {
        title: "Permissions on the server",
        text: "A typed permission catalogue is checked on every request, with custom roles, a shop-keeper role that unlocks prices, and an admin \"view as role\" preview.",
      },
      {
        title: "Phone-first PWA",
        text: "Installable app with a bottom tab bar, tables that turn into card lists on mobile, camera capture with image compression, and a service worker that caches only the shell — never customer or profit data.",
      },
      {
        title: "CI/CD to a self-hosted server",
        text: "GitHub Actions lints, typechecks and builds, ships the build as an artifact to a self-hosted runner, deploys and gates on a health check. Separate liveness and deep readiness endpoints.",
      },
      {
        title: "Built for real hosting",
        text: "Tuned for Supabase's PgBouncer pooling, Cloudflare R2 storage with a local fallback, storage garbage collection, production backups, and Caddy / Nginx / systemd deploy configs.",
      },
      {
        title: "SEO for the storefront",
        text: "Public catalog with generated sitemap, robots and Open Graph images, so client products are indexable.",
      },
    ],
    architecture: [
      {
        title: "App",
        points: [
          "Next.js App Router with feature modules (sales, purchases, inventory, ledgers, reports…)",
          "TanStack Query and Table, React Hook Form + Zod on shared schemas",
          "Hashed server-side session tokens, proxy-level route protection",
        ],
      },
      {
        title: "Data",
        points: [
          "PostgreSQL via Prisma, 28 models with versioned migrations",
          "Decimal arithmetic for all money fields",
          "Cloudflare R2 for product images through the S3 SDK",
        ],
      },
      {
        title: "Delivery",
        points: [
          "GitHub Actions: lint, typecheck, build, artifact, self-hosted deploy",
          "Post-deploy health check gate",
          "Render blueprint and VPS (Caddy/Nginx + systemd) options",
        ],
      },
    ],
    stack: [
      { group: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query"] },
      { group: "Backend", items: ["Next.js route handlers", "Prisma", "PostgreSQL", "Zod"] },
      { group: "Storage", items: ["Cloudflare R2", "Supabase", "sharp"] },
      { group: "Ops", items: ["GitHub Actions", "Self-hosted runner", "Caddy", "PWA"] },
    ],
  },
];
