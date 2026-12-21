import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const BUCKET = "portfolio";
const HOST = "portfolio.wasifali.net";
const ZONE_ID = "39df1236e8096ee837fe56f52870b62d";
const DIST = "dist";
const MANIFEST = ".deploy-manifest.json";
const CONCURRENCY = 6;
const RETRIES = 3;

const args = new Set(process.argv.slice(2));
const force = args.has("--force");
const skipBuild = args.has("--skip-build");

const CONTENT_TYPES = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  json: "application/json; charset=utf-8",
  xml: "application/xml; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  ico: "image/x-icon",
  woff2: "font/woff2",
  mp4: "video/mp4",
  webm: "video/webm",
  pdf: "application/pdf",
};

function contentType(key) {
  const ext = key.split(".").pop().toLowerCase();
  return CONTENT_TYPES[ext] ?? "application/octet-stream";
}

function cacheControl(key) {
  if (key.startsWith("_astro/")) return "public, max-age=31536000, immutable";
  if (key.endsWith(".html")) return "public, max-age=0, must-revalidate";
  if (key.startsWith("video/")) return "public, max-age=604800";
  return "public, max-age=3600";
}

function run(command, commandArgs, { quiet = false } = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, commandArgs, { stdio: quiet ? ["ignore", "pipe", "pipe"] : "inherit" });
    let output = "";
    child.stdout?.on("data", (chunk) => (output += chunk));
    child.stderr?.on("data", (chunk) => (output += chunk));
    child.on("close", (code) => resolve({ code, output }));
  });
}

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(path);
    return entry.name === ".DS_Store" ? [] : [path];
  });
}

function hashFile(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

async function upload(file) {
  const key = relative(DIST, file).split(sep).join("/");
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    const { code, output } = await run(
      "npx",
      [
        "wrangler", "r2", "object", "put", `${BUCKET}/${key}`,
        "--file", file,
        "--content-type", contentType(key),
        "--cache-control", cacheControl(key),
        "--remote",
      ],
      { quiet: true },
    );
    if (code === 0) return;
    if (attempt === RETRIES) throw new Error(`Upload failed for ${key}\n${output.trim().split("\n").slice(-5).join("\n")}`);
    await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
  }
}

async function purgeCache() {
  const token = process.env.PORTFOLIO_CF_TOKEN;
  if (!token) {
    console.warn(`\n! PORTFOLIO_CF_TOKEN is not set, so the Cloudflare cache was not cleared.`);
    console.warn(`  Visitors may see the old pages for up to a day. See README → Deployment.`);
    return;
  }
  const response = await fetch(`https://api.cloudflare.com/client/v4/zones/${ZONE_ID}/purge_cache`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ hosts: [HOST] }),
  });
  const result = await response.json();
  if (!result.success) throw new Error(`Cache purge failed: ${JSON.stringify(result.errors)}`);
  console.log(`✓ Cleared the Cloudflare cache for ${HOST}`);
}

if (!skipBuild) {
  console.log("Building the site…");
  const { code } = await run("pnpm", ["run", "build"]);
  if (code !== 0) process.exit(code);
}

if (!existsSync(DIST)) {
  console.error(`No ${DIST}/ folder. Run without --skip-build.`);
  process.exit(1);
}

const previous = !force && existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const manifest = {};
const changed = [];
for (const file of listFiles(DIST)) {
  const key = relative(DIST, file).split(sep).join("/");
  const entry = `${hashFile(file)} ${cacheControl(key)}`;
  manifest[key] = entry;
  if (previous[key] !== entry) changed.push(file);
}

console.log(`\n${changed.length} of ${Object.keys(manifest).length} files changed. Uploading to R2 bucket "${BUCKET}"…`);

const failed = [];
let done = 0;
const queue = [...changed];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const file = queue.shift();
      try {
        await upload(file);
      } catch (error) {
        failed.push(error.message);
        delete manifest[relative(DIST, file).split(sep).join("/")];
      }
      done++;
      process.stdout.write(`\r  ${done}/${changed.length} uploaded`);
    }
  }),
);
process.stdout.write("\n");

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));

if (failed.length) {
  console.error(`\n✗ ${failed.length} file(s) failed. Run the deploy again to retry them:\n`);
  for (const message of failed) console.error(message);
  process.exit(1);
}

if (changed.length) await purgeCache();
console.log(`\n✓ Deployed: https://${HOST}`);
