import React from "react";
import { Sequence, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { C, MONO, clamp } from "./theme.js";
import { segAt, outFrame, cameraAt, project } from "./timeline.js";

const Callout = ({ at, label, accent, toScreen, W, H, x, y, kind }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = f - at;
  if (local < -2 || local > 46) return null;
  const pop = spring({ frame: local + 2, fps, config: { damping: 14, stiffness: 180 } });
  const out = interpolate(local, [36, 46], [1, 0], clamp);
  const p = toScreen(x, y);
  const left = Math.min(Math.max(p.x + 22, 12), W - 300);
  const top = Math.min(Math.max(p.y + 20, 12), H - 54);
  const ring = interpolate(local, [0, 18], [0.4, 1.8], clamp);
  return (
    <>
      {kind === "click" && (
        <div style={{
          position: "absolute", left: p.x - 30, top: p.y - 30, width: 60, height: 60, borderRadius: 30,
          border: `3px solid ${accent}`, transform: `scale(${ring})`, opacity: interpolate(local, [0, 18], [0.9, 0], clamp),
        }} />
      )}
      <div style={{
        position: "absolute", left, top, transform: `scale(${pop})`, transformOrigin: "0 0", opacity: out,
        padding: "8px 14px", borderRadius: 12, background: "rgba(10,15,28,0.9)", border: `1px solid ${accent}88`,
        color: C.text, fontSize: 17, fontWeight: 650, whiteSpace: "nowrap", boxShadow: `0 10px 30px rgba(0,0,0,0.5), 0 0 24px ${accent}33`,
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span style={{ width: 8, height: 8, borderRadius: 4, background: accent }} />
        {label}
      </div>
    </>
  );
};

const SpeedBadge = ({ rate, accent }) => {
  const f = useCurrentFrame();
  return (
    <div style={{
      position: "absolute", right: 16, top: 14, padding: "7px 13px", borderRadius: 999,
      background: "rgba(10,15,28,0.88)", border: `1px solid ${accent}77`, color: accent,
      fontFamily: MONO, fontSize: 17, fontWeight: 700, display: "flex", gap: 8, alignItems: "center",
    }}>
      <span style={{ display: "inline-flex", gap: 1 }}>
        {[0, 1].map((i) => (
          <svg key={i} width="13" height="14" viewBox="0 0 12 14" style={{ opacity: 0.45 + 0.55 * Math.abs(Math.sin((f + i * 4) / 5)) }}>
            <path d="M0 0 L12 7 L0 14Z" fill={accent} />
          </svg>
        ))}
      </span>
      {Math.round(rate)}×
    </div>
  );
};

export const ClipView = ({ src, segs, keys, events = [], W, H, accent = C.a1, callouts = true, badge = true, offset = 0, base }) => {
  const frame = useCurrentFrame() - offset;
  const cam = cameraAt(keys, frame);
  const { ox, oy, toScreen } = project(cam, W, H);
  const seg = segAt(segs, Math.max(0, frame));
  const marks = callouts
    ? events
        .filter((e) => e.label && (e.type === "click" || e.type === "type-start" || e.callout) && e.x != null && !e.noCallout)
        .map((e) => ({ e, at: outFrame(segs, e.t) }))
        .filter(({ at }) => at && at.rate <= 4.5)
    : [];
  return (
    <div style={{ position: "relative", width: W, height: H, overflow: "hidden", background: C.ink }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${ox}px, ${oy}px) scale(${cam.z})` }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: base ? `translate(${-(base.x - 0.5 / base.z) * W * base.z}px, ${-(base.y - 0.5 / base.z) * H * base.z}px) scale(${base.z})` : undefined }}>
        {segs.map((s, i) => (
          <Sequence key={i} from={s.start + offset} durationInFrames={s.frames} layout="none">
            <OffthreadVideo
              src={staticFile(src)}
              trimBefore={Math.round(s.from * 30)}
              playbackRate={s.rate}
              muted
              style={{ position: "absolute", width: W, height: H, objectFit: "cover" }}
            />
          </Sequence>
        ))}
        </div>
      </div>
      {seg.rate >= 7 && badge && <SpeedBadge rate={seg.rate} accent={accent} />}
      {marks.map(({ e, at }, i) => (
        <Callout key={i} at={at.f + offset} label={e.label} accent={accent} toScreen={toScreen} W={W} H={H} x={e.x} y={e.y} kind={e.type} />
      ))}
    </div>
  );
};
