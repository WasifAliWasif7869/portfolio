import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { C, MONO, clamp } from "./theme.js";
import { ClipView } from "./ClipView.jsx";
import { buildSegments, cameraKeys, sourceTime } from "./timeline.js";

const useUrl = (shot, offset = 0) => {
  const f = useCurrentFrame() - offset;
  if (!shot.urls) return shot.url;
  const t = sourceTime(shot.segs, Math.max(0, f));
  return shot.urls.filter(([from]) => t >= from).pop()?.[1] ?? shot.url;
};

const curate = (events, show, zoom) =>
  events.map((e) => {
    const out = { ...e };
    if (show) {
      const hit = show.find((x) => (typeof x === "string" ? x === e.label : x.label === e.label && (x.type ?? e.type) === e.type));
      out.noCallout = !hit;
      if (hit) {
        out.callout = true;
        if (hit.as) out.label = hit.as;
      }
    }
    if (zoom) {
      const z = zoom.find((x) => (typeof x === "string" ? x === e.label : x.label === e.label && (x.type ?? e.type) === e.type));
      out.noZoom = !z;
      if (z) {
        out.focus = true;
        if (typeof z === "object" && z.zoom) out.zoom = z.zoom - 1;
        if (typeof z === "object" && z.fy) out.fy = z.fy;
        if (typeof z === "object" && z.hold) out.hold = z.hold;
      }
    }
    return out;
  });

export const prepare = (shot) => {
  const segs = buildSegments(shot.segs);
  const b = shot.base;
  const raw = b
    ? (shot.events ?? []).map((e) => {
        if (e.x == null) return e;
        const x = (e.x - (b.x * 1440 - 720 / b.z)) * b.z;
        const y = (e.y - (b.y * 900 - 450 / b.z)) * b.z;
        const out = x < 0 || x > 1440 || y < 0 || y > 900;
        return { ...e, x, y, ...(out ? { noCallout: true, noZoom: true } : {}) };
      })
    : shot.events ?? [];
  const events = curate(raw, shot.show, shot.zoom).map((e, i) => (raw[i].noZoom ? { ...e, noZoom: true, noCallout: true, focus: false } : e));
  const keys = shot.noCamera ? [] : cameraKeys(segs, events, { maxRate: 4.5, ...shot.camera });
  return { ...shot, events, segs, keys, frames: segs.reduce((t, s) => t + s.frames, 0) };
};

const Chrome = ({ url, product, accent, W, children }) => (
  
  <div style={{
    width: W, borderRadius: 14, overflow: "hidden", border: `1px solid ${C.line}`, background: "#0d1322",
    boxShadow: `0 40px 100px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.04), 0 0 90px ${accent}26`,
  }}>
    <div style={{ height: 32, display: "flex", alignItems: "center", gap: 7, padding: "0 12px", background: "#111827", borderBottom: `1px solid ${C.line}` }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 10, height: 10, borderRadius: 5, background: c }} />)}
      <span style={{ marginLeft: 12, flex: 1, maxWidth: 520, padding: "4px 11px", borderRadius: 7, background: C.ink, color: C.muted, fontSize: 13, fontFamily: MONO, whiteSpace: "nowrap", overflow: "hidden" }}>{url}</span>
      <span style={{ marginLeft: "auto", color: accent, fontSize: 12, fontWeight: 800, letterSpacing: 1.4, textTransform: "uppercase" }}>{product}</span>
    </div>
    {children}
  </div>
);

const Rise = ({ children, delay = 0, y = 22, x = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - delay, fps, config: { damping: 200 }, durationInFrames: 16 });
  return <div style={{ opacity: s, transform: `translate(${(1 - s) * x}px, ${(1 - s) * y}px)` }}>{children}</div>;
};

const Step = ({ n, accent }) => (
  <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 700, color: accent, padding: "4px 9px", borderRadius: 8, border: `1px solid ${accent}66`, background: `${accent}14` }}>{n}</span>
);

const BottomCaption = ({ title, sub, accent, step }) => (
  <div style={{ position: "absolute", left: 140, right: 140, bottom: 26, display: "flex", alignItems: "center", gap: 16 }}>
    <Rise delay={4}>{step && <Step n={step} accent={accent} />}</Rise>
    <div>
      <Rise delay={5} y={14}><div style={{ fontSize: 30, fontWeight: 800, color: C.text, letterSpacing: -0.5 }}>{title}</div></Rise>
      <Rise delay={9} y={10}><div style={{ fontSize: 17, color: C.muted, marginTop: 2 }}>{sub}</div></Rise>
    </div>
  </div>
);

export const ShotFrame = ({ shot }) => {
  const W = 1000;
  const H = 625;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 140, top: 18 }}>
        <Chrome url={useUrl(shot)} product={shot.product} accent={shot.accent} W={W}>
          <ClipView src={shot.src} segs={shot.segs} keys={shot.keys} events={shot.events} W={W} H={H} accent={shot.accent} base={shot.base} />
        </Chrome>
      </div>
      <BottomCaption title={shot.title} sub={shot.sub} accent={shot.accent} step={shot.step} />
    </AbsoluteFill>
  );
};

export const ShotSide = ({ shot, flip = false }) => {
  const f = useCurrentFrame();
  const W = 830;
  const H = 519;
  const tilt = interpolate(f, [0, 40], [flip ? 14 : -14, flip ? 5 : -5], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 130, [flip ? "left" : "right"]: 48, perspective: 1800 }}>
        <div style={{ transform: `rotateY(${tilt}deg)`, transformOrigin: flip ? "left center" : "right center" }}>
          <Chrome url={useUrl(shot)} product={shot.product} accent={shot.accent} W={W}>
            <ClipView src={shot.src} segs={shot.segs} keys={shot.keys} events={shot.events} W={W} H={H} accent={shot.accent} base={shot.base} />
          </Chrome>
        </div>
      </div>
      <div style={{ position: "absolute", top: 190, width: 330, [flip ? "right" : "left"]: 56 }}>
        <Rise delay={2} x={flip ? 30 : -30} y={0}>{shot.step && <Step n={shot.step} accent={shot.accent} />}</Rise>
        <Rise delay={5} x={flip ? 30 : -30} y={0}>
          <div style={{ fontSize: 46, lineHeight: 1.05, fontWeight: 850, letterSpacing: -1.2, color: C.text, marginTop: 18 }}>{shot.title}</div>
        </Rise>
        <Rise delay={10} x={flip ? 30 : -30} y={0}>
          <div style={{ fontSize: 20, lineHeight: 1.4, color: C.muted, marginTop: 16 }}>{shot.sub}</div>
        </Rise>
        {shot.points && (
          <div style={{ marginTop: 26, display: "grid", gap: 10 }}>
            {shot.points.map((p, i) => (
              <Rise key={p} delay={16 + i * 5} x={flip ? 20 : -20} y={0}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", color: C.text, fontSize: 18, fontWeight: 600 }}>
                  <span style={{ width: 7, height: 7, borderRadius: 4, background: shot.accent, boxShadow: `0 0 10px ${shot.accent}` }} />{p}
                </div>
              </Rise>
            ))}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const ShotBleed = ({ shot }) => (
  <AbsoluteFill>
    <ClipView src={shot.src} segs={shot.segs} keys={shot.keys} events={shot.events} W={1280} H={800} accent={shot.accent} base={shot.base} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 210, background: "linear-gradient(transparent, rgba(10,15,28,0.94))" }} />
    <div style={{ position: "absolute", left: 40, bottom: 34, display: "flex", gap: 16, alignItems: "flex-end" }}>
      <div style={{ width: 5, height: 70, borderRadius: 3, background: `linear-gradient(${shot.accent}, ${C.a2})` }} />
      <div>
        <Rise delay={2}><div style={{ color: shot.accent, fontSize: 15, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>{shot.product}{shot.step ? ` · ${shot.step}` : ""}</div></Rise>
        <Rise delay={5}><div style={{ fontSize: 40, fontWeight: 850, color: C.text, letterSpacing: -0.8 }}>{shot.title}</div></Rise>
        <Rise delay={9}><div style={{ fontSize: 19, color: C.muted }}>{shot.sub}</div></Rise>
      </div>
    </div>
  </AbsoluteFill>
);

export const ShotSplit = ({ left, right, title, sub, accent }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = 596;
  const H = 373;
  const inL = spring({ frame: f, fps, config: { damping: 200 }, durationInFrames: 20 });
  const inR = spring({ frame: f - 6, fps, config: { damping: 200 }, durationInFrames: 20 });
  const pane = (shot, p, from) => (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * 40 * from}px)` }}>
      <Chrome url={useUrl(shot)} product={shot.product} accent={shot.accent} W={W}>
        <ClipView src={shot.src} segs={shot.segs} keys={shot.keys} events={shot.events} W={W} H={H} accent={shot.accent} base={shot.base} />
      </Chrome>
      <div style={{ marginTop: 14, color: C.text, fontSize: 21, fontWeight: 700 }}>{shot.title}</div>
      <div style={{ color: C.muted, fontSize: 16, marginTop: 2 }}>{shot.sub}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 36, right: 36, top: 52 }}>
        <Rise><div style={{ fontSize: 46, fontWeight: 850, color: C.text, letterSpacing: -0.8 }}>{title}</div></Rise>
        <Rise delay={4}><div style={{ fontSize: 18, color: C.muted, marginTop: 4 }}>{sub}</div></Rise>
      </div>
      <div style={{ position: "absolute", left: 36, top: 196, display: "flex", gap: 24 }}>
        {pane(left, inL, 1)}
        {pane(right, inR, -1)}
      </div>
      <div style={{ position: "absolute", left: 639, top: 196, width: 2, height: 405, background: `linear-gradient(transparent, ${accent}, transparent)`, opacity: 0.6 }} />
    </AbsoluteFill>
  );
};

export const ShotPip = ({ main, pip, pipAt = 20 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - pipAt, fps, config: { damping: 15, stiffness: 120 } });
  const W = 400;
  const H = 250;
  return (
    <AbsoluteFill>
      <ShotFrame shot={main} />
      <div style={{
        position: "absolute", right: 70, top: 380, transform: `translateY(${(1 - p) * 300}px) rotate(${(1 - p) * 6}deg)`, opacity: p,
        borderRadius: 14, boxShadow: `0 30px 80px rgba(0,0,0,0.7), 0 0 0 2px ${pip.accent}88`,
      }}>
        <Chrome url={useUrl(pip, pipAt)} product={pip.title} accent={pip.accent} W={W}>
          <ClipView src={pip.src} segs={pip.segs} keys={pip.keys} events={pip.events} W={W} H={H} accent={pip.accent} callouts={false} offset={pipAt} base={pip.base} />
        </Chrome>
      </div>
    </AbsoluteFill>
  );
};
