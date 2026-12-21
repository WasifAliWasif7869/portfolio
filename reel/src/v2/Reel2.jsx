import React from "react";
import { linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { pushCut } from "@remotion/transitions/push-cut";
import { C } from "./theme.js";
import { prepare, ShotFrame, ShotSide, ShotBleed, ShotSplit, ShotPip } from "./Shot.jsx";
import { Intro, ProductTitle, Rbi, Outro } from "./scenes.jsx";
import { whip, cursorIris, zoomThrough } from "./transitions.jsx";
import { autoSegments } from "./timeline.js";
import { Series, seriesFrames } from "./Proto.jsx";
import CLIPS from "./clips.generated.json";

const PP = { product: "Prompt Privacy", accent: C.a2 };
const CV = { product: "CloudVault", accent: C.a1, url: "cloud-vault-user.wasifali.net/my-files" };
const SS = { product: "StockSync", accent: C.a3 };

const clip = (name) => CLIPS[name];
const ev = (name) => clip(name)?.events ?? [];
const src = (name) => clip(name)?.src;

const cvClip = (name) => clip(name) ?? null;

const cvShot = (name, extra) => {
  const c = cvClip(name);
  if (!c) return null;
  const events = c.events ?? [];
  const to = Math.max(0.5, (c.duration ?? 10) - 0.2);
  return prepare({
    ...CV, src: c.src, events,
    segs: extra.segs ?? autoSegments(events, { from: extra.from ?? 0.4, to: extra.to ?? to, rate: extra.rate ?? 2.2, fast: 9 }),
    ...extra,
  });
};

const ppChat = prepare({
  ...PP, src: src("pp-chat"), url: "console.promptprivacy.com/chat/assistant", events: ev("pp-chat"),
  segs: [[0.6, 5.6, 2], [5.6, 13.7, 5], [13.7, 14.3, 1.5], [14.3, 22.9, 12], [22.9, 24.7, 1.3], [24.7, 36.0, 6]],
  show: ["Open model picker", "Choose Azure ChatGPT 4o", { label: "Type prompt", as: "“Explain how to build a secure multi-tenant SaaS…”" }],
  zoom: ["Open model picker", "Choose Azure ChatGPT 4o", { label: "Type prompt", type: "type-start", zoom: 1.9 }, { label: "Answer appears (PP renders the full reply at once)", zoom: 1.35 }],
  title: "Private AI chat", sub: "Pick a model, ask, get a long structured answer", step: "01",
});

const ppRbac = prepare({
  ...PP, src: src("pp-tour"), url: "console.promptprivacy.com/account/overview", urls: [[1.6, "console.promptprivacy.com/account/overview"], [4.3, "console.promptprivacy.com/account/iam/users"], [8.4, "console.promptprivacy.com/account/iam/users/manage-roles"]], events: ev("pp-tour"),
  segs: [[1.6, 8.8, 3], [8.8, 17.8, 3]],
  show: ["Expand IAM", "IAM users", "Manage roles", { label: "Custom roles", as: "Custom roles per tenant" }],
  zoom: ["Expand IAM", "IAM users", "Manage roles", { label: "Default roles", zoom: 1.5 }, { label: "Role: IAM Manager", zoom: 1.7 }],
  title: "IAM & role-based access", sub: "Default and custom roles, per tenant", step: "02",
  points: ["Users and licences", "Default + custom roles", "Admin portal, same monorepo"],
});

const ppLogs = prepare({
  ...PP, src: src("pp-tour"), url: "console.promptprivacy.com/account/logs", urls: [[17.0, "console.promptprivacy.com/account/iam/users/manage-roles"], [19.0, "console.promptprivacy.com/account/logs"]], events: ev("pp-tour"),
  segs: [[17.8, 19.3, 1.5], [19.3, 25.0, 9], [25.0, 28.2, 1.1]],
  show: [], zoom: [{ label: "Logs", type: "click" }], title: "Audit logs", sub: "Level, type and outcome for every action",
});

const ppAlerts = prepare({
  ...PP, src: src("pp-alerts"), url: "console.promptprivacy.com/observability/alerts/list", events: ev("pp-alerts"),
  segs: [[1.5, 11.8, 2.5]], show: [], zoom: ["Anomalies tab", "Vulnerabilities tab"],
  title: "Observability alerts", sub: "IPs, domains, anomalies, vulnerabilities",
});

const ppAgents = prepare({
  ...PP, src: src("pp-tour"), url: "console.promptprivacy.com/agent-studio/agent-marketplace", urls: [[27.0, "console.promptprivacy.com/account/logs"], [29.9, "console.promptprivacy.com/agent-studio/agent-marketplace"]], events: ev("pp-tour"),
  segs: [[28.2, 35.0, 2.8]], show: ["Agent Studio"], zoom: [{ label: "Agent Studio", type: "click", zoom: 1.5 }, { label: "Agent cards", zoom: 1.45 }],
  title: "Agent Studio", sub: "A marketplace of ready-made AI agents", step: "04",
});

const ssLogin = prepare({
  ...SS, src: src("ss-login-dashboard"), url: "localhost:3007/login", urls: [[0, "localhost:3007"], [3.5, "localhost:3007/login"], [12.8, "localhost:3007/dashboard"]], events: ev("ss-login-dashboard"),
  segs: [[2.0, 10.9, 3], [10.9, 12.8, 8], [12.8, 18.5, 2.2]],
  show: ["Sign in", "Type admin email", { label: "Revenue KPI", as: "Revenue, COGS & profit" }],
  zoom: [{ label: "Type admin email", type: "type-start" }, { label: "Sign in", type: "click" }, { label: "Revenue KPI", zoom: 1.5 }, { label: "Sales chart", zoom: 1.45 }],
  title: "Sign in to the admin dashboard", sub: "Demo company · seeded through the app's own API", step: "01",
});

const ssSale = prepare({
  ...SS, src: src("ss-sale"), url: "localhost:3007/dashboard/sales/new", urls: [[0, "localhost:3007/dashboard/sales"], [2.0, "localhost:3007/dashboard/sales/new"], [36.0, "localhost:3007/dashboard/inventory"]], events: ev("ss-sale"),
  segs: [[0.5, 25.9, 5.5], [25.9, 27.4, 8], [27.4, 29.4, 1.4], [36.2, 44.8, 4]],
  show: ["New sale", "Choose Bilal Ahmed", "Add headphones", "Record sale", { label: "Stock after sale", as: "Stock drops automatically" }],
  zoom: ["New sale", "Customer picker", "Add headphones", "Pay in full", "Record sale", { label: "Sale detail", zoom: 1.4 }, { label: "Search stock", type: "click" }, { label: "Stock after sale", zoom: 1.6 }],
  title: "Record a sale", sub: "Invoice, payment and stock ledger in one save", step: "02",
});

const ssRbac = prepare({
  ...SS, src: src("ss-rbac"), url: "localhost:3007/dashboard/users", events: ev("ss-rbac"),
  segs: [[1.5, 18.2, 4.5], [19.8, 24.5, 3]],
  show: ["Choose Staff role", "Roles & permissions"], zoom: ["New user", "Choose Staff role", "Create user", "Roles & permissions"],
  title: "Users & RBAC", sub: "Granular permissions per role",
});

const ssAudit = prepare({
  ...SS, src: src("ss-audit"), url: "localhost:3007/dashboard/audit", urls: [[0, "localhost:3007/dashboard/users"], [2.6, "localhost:3007/dashboard/audit"]], events: ev("ss-audit"),
  segs: [[0.6, 13.0, 2.3]], show: [], zoom: ["Audit log", { label: "User created / sale created", zoom: 1.6 }, "Open audit entry"],
  title: "Append-only audit log", sub: "The new user and sale appear instantly",
});

const ssReports = prepare({
  ...SS, src: src("ss-reports"), url: "localhost:3007/dashboard/reports/profit", urls: [[0, "localhost:3007/dashboard/reports"], [1.9, "localhost:3007/dashboard/reports/profit"]], events: ev("ss-reports"),
  segs: [[0.8, 14.0, 3.5]], show: ["This quarter"], zoom: ["Profit & loss report", "Date range", "This quarter", { label: "Trend chart", zoom: 1.4 }],
  title: "Profit & loss", sub: "Margins and trend for any period", step: "04",
});

const cvDesktop = cvShot("cv-desktop", {
  segs: [[4.6, 12.9, 3.5], [12.9, 17.0, 3.5], [17.0, 21.7, 2.6], [21.7, 26.0, 4]],
  show: ["Open Files", { label: "Open video", type: "click" }, { label: "Play video", type: "click" }],
  zoom: [{ label: "Open Files", type: "click" }, { label: "Open video", type: "click", zoom: 1.7 }],
  title: "A desktop in the browser", sub: "Windowed apps, a dock and a built-in video player", step: "01",
});
const cvUpload = cvShot("cv-upload", {
  segs: [[0.4, 5.0, 2.2], [5.0, 9.9, 6], [9.9, 14.5, 2.2]],
  show: ["Upload", "Upload file", { label: "Uploaded image", as: "Uploaded · verified by hash" }],
  zoom: [{ label: "Upload", type: "click" }, { label: "Upload file", type: "click" }, { label: "Uploaded image", zoom: 1.8 }],
  title: "Upload", sub: "Multipart uploads to R2, each part hash-verified", step: "02",
});
const cvSearch = cvShot("cv-search", {
  segs: [[4.8, 9.1, 2.2], [9.1, 24.8, 16], [24.8, 30.7, 2.4], [30.7, 35.5, 2.5]],
  show: [{ label: "Query: bee on a flower", as: "“a bee collecting honey on a flower”" }, "Match score", "Jump to matching moment"],
  zoom: [{ label: "Query: bee on a flower", type: "type-start", zoom: 1.8 }, { label: "Match score", zoom: 1.7 }, { label: "Why it matched", zoom: 1.6 }, { label: "Jump to matching moment", type: "click" }],
  title: "Smart Search", sub: "Find a video by what happens in it", step: "03", points: ["Text, image, audio & video", "Qdrant vectors", "Jump to the exact moment"],
});
const cvChat = cvShot("cv-chat", {
  base: { z: 1.3, x: 0.615, y: 0.56 },
  segs: [[6.9, 13.9, 3], [13.9, 66.3, 20], [66.3, 72.3, 1.5], [72.3, 80.0, 4.5]],
  show: [{ label: "Type prompt", type: "type-start", as: "Ask about your files" }],
  zoom: [{ label: "Type prompt", type: "type-start", zoom: 1.6 }],
  title: "Chat with AI", sub: "Searches your files with tools, then streams the answer", step: "04",
});
const cvAnalytics = cvShot("cv-analytics", {
  segs: [[4.6, 15.5, 3], [15.5, 19.5, 3]],
  show: ["Range: 90 days", "Storage growth"],
  zoom: [{ label: "Range: 7 days", type: "click" }, { label: "Range: 12 months", type: "click" }, { label: "Storage growth", zoom: 1.5 }],
  title: "Analytics", sub: "Storage, growth and ingestion", step: "05",
});
const cvApps = cvShot("cv-apps", {
  segs: [[4.6, 15.0, 3.4]],
  show: [], zoom: [{ label: "Profile and plan", zoom: 1.4 }],
  title: "Account & plan", sub: "Profile, sessions and plan limits", step: "06",
});
const cvRbi = cvShot("cv-rbi", {
  url: "cloud-vault-user.wasifali.net/my-files",
  segs: [[1.0, 7.5, 3], [7.5, 20.0, 14], [20.0, 24.0, 4], [24.0, 29.6, 7], [29.6, 32.3, 3.5], [32.3, 37.6, 9], [37.6, 40.6, 2.6], [40.6, 44.5, 8], [44.5, 50.6, 4], [50.6, 57.5, 1]],
  show: ["Anonymous isolated session", { label: "Type youtube.com", type: "type-start" }, "Open video", { label: "Playback", as: "Live video over WebRTC" }],
  zoom: [{ label: "Anonymous isolated session", type: "click" }, { label: "Type youtube.com", type: "type-start" }, { label: "Open video", type: "click" }, { label: "Playback", zoom: 1.22, hold: 210 }],
  title: "Live: YouTube inside the isolated browser", sub: "The page runs in a container. You only receive the WebRTC stream", rate: 1,
});

const T = (n) => linearTiming({ durationInFrames: n });
const S = (n) => springTiming({ config: { damping: 200 }, durationInFrames: n });
const full = { width: 1280, height: 800 };


const cvList = [
  { frames: 48, el: <ProductTitle eyebrow="Hobby project · open source" name="CloudVault" accent={C.a1} line="A cloud desktop for your files: search by meaning, chat with AI, browse in isolation." chips={["Express 5", "BullMQ workers", "Redis", "Qdrant", "WebRTC"]} bg={(cvSearch ?? cvChat)?.src} bgFrom={4} />, tr: [wipe({ direction: "from-bottom-left" }), T(16)], chapter: "CloudVault" },
  cvDesktop && { frames: cvDesktop.frames, el: <ShotBleed shot={cvDesktop} />, tr: [zoomThrough(), T(14)] },
  cvUpload && { frames: cvUpload.frames, el: <ShotFrame shot={cvUpload} />, tr: [slide({ direction: "from-right" }), S(14)] },
  cvSearch && { frames: cvSearch.frames, el: <ShotSide shot={cvSearch} />, tr: [whip(), T(12)] },
  cvChat && { frames: cvChat.frames, el: <ShotFrame shot={cvChat} />, tr: [cursorIris({ x: 900, y: 420 }), T(16)] },
  cvAnalytics && (cvSearch
    ? { frames: Math.max(cvAnalytics.frames, 90), el: <ShotPip main={cvAnalytics} pip={cvSearch} pipAt={14} />, tr: [clockWipe(full), T(18)] }
    : { frames: cvAnalytics.frames, el: <ShotBleed shot={cvAnalytics} />, tr: [clockWipe(full), T(18)] }),
  cvApps && { frames: cvApps.frames, el: <ShotSide shot={cvApps} flip />, tr: [slide({ direction: "from-left" }), S(14)] },
].filter(Boolean);

export const REEL2 = [
  {
    frames: 120,
    el: <Intro cards={[{ img: "intro/pp.jpg", name: "Prompt Privacy", accent: C.a2 }, { img: "intro/cv.jpg", name: "CloudVault", accent: C.a1 }, { img: "intro/ss.jpg", name: "StockSync", accent: C.a3 }]} />,
  },
  { frames: 48, el: <ProductTitle eyebrow="Work SaaS · Spark AI" name="Prompt Privacy" accent={C.a2} line="Secure enterprise AI workspace: chat, agents, governance." chips={["Monorepo: user + admin portals", "5 shared packages", "Next.js 16 · React 19", "Streaming AI chat"]} bg={src("pp-chat")} bgFrom={30} />, tr: [fade(), T(14)], chapter: "Prompt Privacy" },
  { frames: ppChat.frames, el: <ShotFrame shot={ppChat} />, tr: [pushCut({ flashColor: C.a2, flashOpacity: 0.25 }), T(14)] },
  { frames: ppRbac.frames, el: <ShotSide shot={ppRbac} />, tr: [whip(), T(12)] },
  { frames: Math.max(ppLogs.frames, ppAlerts.frames) + 6, el: <ShotSplit left={ppLogs} right={ppAlerts} title="Audit & observability" sub="Every action logged · security alerts in one place" accent={C.a2} />, tr: [slide({ direction: "from-bottom" }), S(16)] },
  { frames: ppAgents.frames, el: <ShotBleed shot={ppAgents} />, tr: [cursorIris({ x: 640, y: 400 }), T(16)] },
  ...cvList,
  { frames: 150, el: <Rbi />, tr: [whip({ direction: "left" }), T(12)], chapter: "RBI" },
  ...(cvRbi ? [{ frames: cvRbi.frames, el: <ShotFrame shot={cvRbi} />, tr: [zoomThrough(), T(14)] }] : []),
  { frames: 48, el: <ProductTitle eyebrow="Client project · in production" name="StockSync" accent={C.a3} line="Inventory, sales and profit for a live retail business. Demo data shown." chips={["Next.js", "Prisma · Postgres", "RBAC", "Audit logs", "Push-to-deploy"]} bg={src("ss-login-dashboard")} bgFrom={15} />, tr: [wipe({ direction: "from-right" }), T(16)], chapter: "StockSync" },
  { frames: ssLogin.frames, el: <ShotFrame shot={ssLogin} />, tr: [zoomThrough(), T(14)] },
  { frames: ssSale.frames, el: <ShotFrame shot={ssSale} />, tr: [slide({ direction: "from-right" }), S(14)] },
  { frames: Math.max(ssRbac.frames, ssAudit.frames) + 6, el: <ShotSplit left={ssRbac} right={ssAudit} title="RBAC + audit, side by side" sub="Create a staff user, then watch it land in the audit log" accent={C.a3} />, tr: [clockWipe(full), T(18)] },
  { frames: ssReports.frames, el: <ShotBleed shot={ssReports} />, tr: [whip({ direction: "left" }), T(12)] },
  {
    frames: 92,
    el: <Outro tiles={["cv-rbi", "pp-chat", "ss-login-dashboard", "cv-search", "ss-sale", "cv-chat", "pp-tour", "cv-desktop", "ss-reports"].map((n) => ({ img: `thumbs/${n}.jpg` }))} />,
    tr: [fade(), T(16)],
  },
];

export const chapterStarts = () => {
  let t = 0;
  const out = {};
  REEL2.forEach((s) => {
    if (s.tr) t -= s.tr[1].getDurationInFrames({ fps: 30 });
    if (s.chapter) out[s.chapter] = +(t / 30).toFixed(2);
    t += s.frames;
  });
  return out;
};

export const REEL2_FRAMES = seriesFrames(REEL2);
export const Reel2 = () => <Series list={REEL2} scale={1.5} />;
