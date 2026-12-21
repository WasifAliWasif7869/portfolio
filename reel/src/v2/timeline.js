import { Easing } from "remotion";

export const FPS = 30;
export const SRC_W = 1440;
export const SRC_H = 900;

export const ACTION_MAX_RATE = 1.8;
export const WAIT_MIN_RATE = 7;

const calmRate = (rate) => (rate >= WAIT_MIN_RATE ? rate : Math.min(rate, ACTION_MAX_RATE));

export const buildSegments = (spec) => {
  let start = 0;
  return spec.map(([from, to, specRate]) => {
    const rate = calmRate(specRate);
    const frames = Math.max(1, Math.round(((to - from) / rate) * FPS));
    const seg = { from, to, rate, start, frames };
    start += frames;
    return seg;
  });
};

export const totalFrames = (segs) => segs.reduce((t, s) => t + s.frames, 0);

export const segAt = (segs, f) => segs.find((s) => f >= s.start && f < s.start + s.frames) ?? segs[segs.length - 1];

export const sourceTime = (segs, f) => {
  const s = segAt(segs, f);
  return s.from + ((f - s.start) / FPS) * s.rate;
};

export const outFrame = (segs, t) => {
  const s = segs.find((x) => t >= x.from && t <= x.to);
  if (!s) return null;
  return { f: s.start + ((t - s.from) / s.rate) * FPS, rate: s.rate };
};

export const autoSegments = (events, { from, to, rate = 1.15, fast = 8, pad = 0.25, extraFast = [] }) => {
  const windows = [...extraFast];
  const byType = (type) => events.filter((e) => e.type === type);
  byType("wait-start").forEach((w) => {
    const end = events.find((e) => e.type === "wait-end" && e.t > w.t);
    if (end) windows.push([w.t + pad, end.t - pad]);
  });
  byType("stream-start").forEach((s) => {
    const first = events.find((e) => e.type === "first-token" && e.t > s.t);
    if (first && first.t - s.t > 1.2) windows.push([s.t + pad, first.t - pad]);
  });
  const merged = windows
    .map(([a, b]) => [Math.max(from, a), Math.min(to, b)])
    .filter(([a, b]) => b - a > 0.6)
    .sort((x, y) => x[0] - y[0])
    .reduce((acc, w) => {
      const last = acc[acc.length - 1];
      if (last && w[0] <= last[1]) last[1] = Math.max(last[1], w[1]);
      else acc.push([...w]);
      return acc;
    }, []);
  const spec = [];
  let cursor = from;
  merged.forEach(([a, b]) => {
    if (a > cursor) spec.push([cursor, a, rate]);
    spec.push([a, b, fast]);
    cursor = b;
  });
  if (to > cursor) spec.push([cursor, to, rate]);
  return spec;
};

const FOCUS = {
  click: { zoom: 1.85, hold: 22 },
  "type-start": { zoom: 1.75, hold: 18 },
  "first-token": { zoom: 1.4, hold: 50 },
  nav: { zoom: 1.6, hold: 16 },
};

export const cameraKeys = (segs, events, { maxRate = 2.2, zoomScale = 1, skip = [] } = {}) => {
  const points = [];
  events.forEach((e, i) => {
    const conf = e.focus && !FOCUS[e.type] ? { zoom: 1.6, hold: 30 } : FOCUS[e.type];
    if (!conf || e.x == null || skip.includes(i) || e.noZoom) return;
    const at = outFrame(segs, e.t);
    if (!at || at.rate > maxRate) return;
    let end = at.f + conf.hold;
    if (e.type === "type-start") {
      const done = events.find((x) => x.type === "type-end" && x.t > e.t);
      const doneAt = done && outFrame(segs, done.t);
      if (doneAt) end = Math.max(end, doneAt.f + 12);
    }
    if (e.type === "first-token") {
      const done = events.find((x) => x.type === "stream-end" && x.t > e.t);
      const doneAt = done && outFrame(segs, done.t);
      if (doneAt) end = Math.min(doneAt.f, at.f + 150);
    }
    if (e.hold) end = at.f + e.hold;
    points.push({ f: at.f, end, z: 1 + (e.zoom ?? conf.zoom - 1) * zoomScale, x: e.x / SRC_W, y: (e.fy ?? e.y) / SRC_H });
  });
  points.sort((a, b) => a.f - b.f);
  const keys = [];
  points.forEach((p, i) => {
    const arrive = Math.max(0, p.f - 6);
    const prev = keys[keys.length - 1];
    if (prev && arrive - prev.f < 30) {
      keys.push({ f: Math.max(prev.f + 8, arrive), z: p.z, x: p.x, y: p.y });
    } else {
      if (prev) keys.push({ f: Math.min(prev.f + 22, arrive - 20), z: 1, x: prev.x, y: prev.y });
      keys.push({ f: Math.max(0, arrive - 20), z: 1, x: p.x, y: p.y });
      keys.push({ f: arrive, z: p.z, x: p.x, y: p.y });
    }
    const next = points[i + 1];
    const hold = next ? Math.min(p.end, next.f - 14) : p.end;
    if (hold > keys[keys.length - 1].f + 2) keys.push({ f: hold, z: p.z, x: p.x, y: p.y });
  });
  const last = keys[keys.length - 1];
  if (last && last.z !== 1) keys.push({ f: last.f + 22, z: 1, x: last.x, y: last.y });
  return keys.filter((k, i) => i === 0 || k.f > keys[i - 1].f);
};

const ease = Easing.bezier(0.65, 0, 0.35, 1);

export const cameraAt = (keys, f) => {
  if (!keys.length || f <= keys[0].f) return keys[0] && f >= keys[0].f ? keys[0] : { z: 1, x: keys[0]?.x ?? 0.5, y: keys[0]?.y ?? 0.5 };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (f >= a.f && f <= b.f) {
      const p = ease((f - a.f) / (b.f - a.f));
      return { z: a.z + (b.z - a.z) * p, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
    }
  }
  return keys[keys.length - 1];
};

export const project = (cam, W, H) => {
  const clamp = (v, lo) => Math.min(0, Math.max(lo, v));
  const ox = clamp(W / 2 - cam.x * W * cam.z, W - W * cam.z);
  const oy = clamp(H / 2 - cam.y * H * cam.z, H - H * cam.z);
  return { ox, oy, toScreen: (x, y) => ({ x: ox + (x / SRC_W) * W * cam.z, y: oy + (y / SRC_H) * H * cam.z }) };
};
