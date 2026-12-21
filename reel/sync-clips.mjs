import { readdirSync, readFileSync, writeFileSync, mkdirSync, copyFileSync, statSync } from "node:fs";
const SRC = "clips";
const DST = "public/c2";
mkdirSync(DST, { recursive: true });
const out = {};
for (const f of readdirSync(SRC).filter((x) => x.endsWith(".mp4"))) {
  const name = f.replace(/\.mp4$/, "");
  copyFileSync(`${SRC}/${f}`, `${DST}/${f}`);
  let meta = { duration: null, events: [] };
  try { meta = JSON.parse(readFileSync(`${SRC}/${name}.json`, "utf8")); } catch {}
  out[name] = { src: `c2/${f}`, duration: meta.duration, events: meta.events ?? [], size: statSync(`${SRC}/${f}`).size };
}
writeFileSync("src/v2/clips.generated.json", JSON.stringify(out, null, 1));
console.log(Object.entries(out).map(([k, v]) => `${k} ${v.duration?.toFixed?.(1)}s ${v.events.length}ev`).join("\n"));
