import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Easing } from "remotion";
import { C, MONO, clamp } from "./theme.js";

const Grad = ({ children, from = C.a1 }) => (
  <span style={{ background: `linear-gradient(90deg, ${from}, ${C.a2}, ${C.a3})`, WebkitBackgroundClip: "text", color: "transparent" }}>{children}</span>
);

const Chip = ({ children, color = C.a1, size = 18 }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 999,
    border: `1px solid ${color}55`, background: `${color}14`, color, fontSize: size, fontWeight: 650,
  }}>{children}</span>
);

const Pop = ({ children, delay = 0, y = 20 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - delay, fps, config: { damping: 16, stiffness: 160 } });
  return <div style={{ opacity: Math.min(1, s), transform: `translateY(${(1 - s) * y}px) scale(${0.9 + 0.1 * Math.min(1, s)})` }}>{children}</div>;
};

export const Backdrop = () => {
  const f = useCurrentFrame();
  const orb = (x, y, size, color, speed, phase) => ({
    position: "absolute", left: x + Math.sin(f / speed + phase) * 70, top: y + Math.cos(f / (speed * 1.3) + phase) * 50,
    width: size, height: size, borderRadius: "50%", background: color, filter: "blur(120px)", opacity: 0.33,
  });
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: "hidden" }}>
      <div style={orb(-160, -200, 620, C.a2, 60, 0)} />
      <div style={orb(820, 380, 560, C.a1, 75, 2)} />
      <div style={orb(380, 520, 480, C.a3, 85, 4)} />
      <AbsoluteFill style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "28px 28px",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        transform: `translateY(${(f * 0.3) % 28}px)`,
      }} />
    </AbsoluteFill>
  );
};

const Letters = ({ text, delay = 0, size = 110 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontSize: size, fontWeight: 880, letterSpacing: -3, color: C.text, lineHeight: 1, display: "flex", overflow: "hidden", paddingBottom: 8 }}>
      {[...text].map((ch, i) => {
        const p = interpolate(f, [delay + i * 1.2, delay + i * 1.2 + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
        return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", transform: `translateY(${(1 - p) * 110}%) rotate(${(1 - p) * 8}deg)`, opacity: p }}>{ch}</span>;
      })}
    </div>
  );
};

export const ProductTitle = ({ eyebrow, name, line, chips, accent, bg, bgFrom = 0 }) => {
  const f = useCurrentFrame();
  const bar = interpolate(f, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      {bg && (
        <AbsoluteFill style={{ opacity: 0.22, filter: "blur(6px) saturate(1.2)", transform: `scale(${1.15 + f * 0.0015}) rotate(-3deg)` }}>
          <OffthreadVideo src={staticFile(bg)} trimBefore={Math.round(bgFrom * 30)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 30% 50%, rgba(10,15,28,0.55), rgba(10,15,28,0.92) 70%)` }} />
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 110px" }}>
        <Pop><div style={{ color: accent, fontSize: 20, fontWeight: 800, letterSpacing: 3.5, textTransform: "uppercase" }}>{eyebrow}</div></Pop>
        <div style={{ height: 4, width: 260 * bar, margin: "18px 0 20px", borderRadius: 4, background: `linear-gradient(90deg, ${accent}, ${C.a2})` }} />
        <Letters text={name} delay={3} />
        <Pop delay={14}><div style={{ fontSize: 28, color: C.muted, marginTop: 16, maxWidth: 900, lineHeight: 1.3 }}>{line}</div></Pop>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
          {chips.map((c, i) => <Pop key={c} delay={18 + i * 2} y={12}><Chip color={i % 2 ? C.a2 : accent}>{c}</Chip></Pop>)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Intro = ({ cards }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = ["Three", "products.", "Built", "end", "to", "end."];
  const titleAt = 46;
  const recede = interpolate(f, [titleAt - 6, titleAt + 14], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const leave = interpolate(f, [94, 106], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ perspective: 1800, justifyContent: "center", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 26, transform: `translateY(${-20 * recede}px) scale(${1 - 0.08 * recede})`, filter: `blur(${recede * 6}px)`, opacity: 1 - 0.72 * recede }}>
          {cards.map((card, i) => {
            const s = spring({ frame: f - i * 8, fps, config: { damping: 200 }, durationInFrames: 28 });
            const tilt = (i - 1) * 9;
            return (
              <div key={card.img} style={{ width: 360, opacity: s, transform: `translateY(${(1 - s) * 90}px) rotateY(${-tilt}deg) translateZ(${i === 1 ? 40 : 0}px)` }}>
                <div style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${card.accent}66`, boxShadow: `0 30px 80px rgba(0,0,0,0.55), 0 0 60px ${card.accent}22`, background: "#0d1322" }}>
                  <div style={{ height: 24, display: "flex", alignItems: "center", gap: 6, padding: "0 10px", background: "#111827" }}>
                    {["#f87171", "#fbbf24", "#34d399"].map((c) => <span key={c} style={{ width: 8, height: 8, borderRadius: 4, background: c, opacity: 0.85 }} />)}
                  </div>
                  <Img src={staticFile(card.img)} style={{ display: "block", width: "100%", height: 225, objectFit: "cover", objectPosition: "top" }} />
                </div>
                <div style={{ marginTop: 12, textAlign: "center", color: card.accent, fontSize: 15, fontWeight: 800, letterSpacing: 2.2, textTransform: "uppercase", opacity: 1 - recede }}>{card.name}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(10,15,28,0.25), rgba(10,15,28,0.85) 70%)", opacity: recede }} />
      <Sequence from={titleAt}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", opacity: leave }}>
          <Pop><div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: C.a1, fontWeight: 800 }}>Wasif Ali · Senior Full-Stack Engineer</div></Pop>
          <div style={{ marginTop: 24, fontSize: 96, fontWeight: 880, letterSpacing: -3, color: C.text, maxWidth: 1150, lineHeight: 1.04 }}>
            {words.map((w, i) => {
              const p = interpolate(f - titleAt, [4 + i * 3, 14 + i * 3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
              return <span key={i} style={{ display: "inline-block", marginRight: 22, opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>{i >= 4 ? <Grad>{w}</Grad> : w}</span>;
            })}
          </div>
          <Pop delay={28}><div style={{ marginTop: 26, fontSize: 26, color: C.muted }}>MERN · Next.js · Redis · BullMQ · WebRTC · AI</div></Pop>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

export const Outro = ({ tiles }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ perspective: 1600, opacity: 0.32 }}>
        <div style={{ position: "absolute", left: -120, top: -80, display: "grid", gridTemplateColumns: "repeat(3, 520px)", gap: 24, transform: `rotateX(28deg) rotateZ(-10deg) translateY(${-f * 1.2}px)` }}>
          {[...tiles, ...tiles.slice(0, 3)].map((t, i) => (
            <div key={i} style={{ width: 520, height: 325, borderRadius: 14, overflow: "hidden", border: `1px solid ${C.line}` }}>
              <Img src={staticFile(t.img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(10,15,28,0.78), rgba(10,15,28,0.97) 65%)" }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <Pop><div style={{ fontSize: 22, color: C.a1, letterSpacing: 4, fontWeight: 800, textTransform: "uppercase" }}>3.5 years · one stack · shipped to production</div></Pop>
        <div style={{ marginTop: 18 }}><Letters text="Wasif Ali" delay={4} size={104} /></div>
        <Pop delay={14}><div style={{ fontSize: 28, color: C.muted, marginTop: 6 }}>Senior Full-Stack MERN Engineer</div></Pop>
        <div style={{ display: "flex", gap: 10, marginTop: 30, justifyContent: "center", flexWrap: "wrap", maxWidth: 1000 }}>
          {["Performance", "SaaS", "Redis caching", "BullMQ queues", "Observability", "CI/CD", "AI-driven engineering"].map((c, i) => (
            <Pop key={c} delay={18 + i * 2} y={12}><Chip color={i % 2 ? C.a2 : C.a1}>{c}</Chip></Pop>
          ))}
        </div>
        <Pop delay={34}><div style={{ marginTop: 36, fontSize: 32, fontFamily: MONO, color: C.text, padding: "10px 22px", borderRadius: 12, border: `1px solid ${C.a1}55`, background: `${C.a1}10` }}>portfolio.wasifali.net</div></Pop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Packet = ({ path, t, color, size = 10 }) => {
  const seg = path.length - 1;
  const pos = t * seg;
  const i = Math.min(seg - 1, Math.floor(pos));
  const k = pos - i;
  const x = path[i][0] + (path[i + 1][0] - path[i][0]) * k;
  const y = path[i][1] + (path[i + 1][1] - path[i][1]) * k;
  return <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: 3, background: color, boxShadow: `0 0 16px ${color}`, opacity: Math.sin(t * Math.PI) }} />;
};

const Wire = ({ x1, x2, y, color, label, below }) => (
  <>
    <div style={{ position: "absolute", left: x1, top: y - 1, width: x2 - x1, height: 2, backgroundImage: `linear-gradient(90deg, ${color}aa 50%, transparent 50%)`, backgroundSize: "12px 2px" }} />
    {label && <div style={{ position: "absolute", left: x1 + 8, top: below ? y + 6 : y - 24, color, fontFamily: MONO, fontSize: 12, fontWeight: 700 }}>{label}</div>}
  </>
);

const Node = ({ x, y, w, title, lines, color, delay, active }) => {
  const f = useCurrentFrame();
  const glow = active ? 0.5 + 0.5 * Math.sin(f / 5) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      <Pop delay={delay}>
        <div style={{ borderRadius: 16, border: `1px solid ${color}${active ? "cc" : "55"}`, background: C.panel, boxShadow: `0 0 ${30 + glow * 40}px ${color}${active ? "55" : "22"}`, padding: "14px 16px" }}>
          <div style={{ color, fontSize: 13, fontWeight: 800, letterSpacing: 1.6, textTransform: "uppercase" }}>{title}</div>
          {lines.map((l) => <div key={l} style={{ color: C.text, fontSize: 17, marginTop: 6, fontWeight: 600 }}>{l}</div>)}
        </div>
      </Pop>
    </div>
  );
};

const RemoteScreen = () => {
  const f = useCurrentFrame();
  const scroll = (f * 1.6) % 260;
  const cx = 230 + Math.sin(f / 18) * 120;
  const cy = 170 + Math.cos(f / 23) * 70;
  return (
    <div style={{ width: 470, height: 330, borderRadius: 14, overflow: "hidden", border: `1px solid ${C.line}`, background: "#0d1322", boxShadow: `0 30px 80px rgba(0,0,0,0.6), 0 0 60px ${C.a1}22`, position: "relative" }}>
      <div style={{ height: 30, display: "flex", alignItems: "center", gap: 6, padding: "0 10px", background: "#111827", borderBottom: `1px solid ${C.line}` }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 9, height: 9, borderRadius: 5, background: c }} />)}
        <span style={{ marginLeft: 8, flex: 1, padding: "3px 9px", borderRadius: 6, background: C.ink, color: C.muted, fontSize: 11, fontFamily: MONO }}>CloudVault · Browser</span>
        <span style={{ fontSize: 10, fontWeight: 800, color: C.a1, display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ width: 7, height: 7, borderRadius: 4, background: C.a1, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 6)) }} />WEBRTC
        </span>
      </div>
      <div style={{ position: "absolute", top: 30, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div style={{ transform: `translateY(${-scroll}px)`, padding: 18 }}>
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ height: i % 3 === 0 ? 70 : 12, width: i % 3 === 0 ? "100%" : `${60 + ((i * 17) % 35)}%`, borderRadius: 8, background: i % 3 === 0 ? `linear-gradient(120deg, ${C.a2}55, ${C.a1}33)` : "rgba(255,255,255,0.12)" }} />
              {i % 3 !== 0 && <div style={{ height: 10, width: "85%", marginTop: 7, borderRadius: 6, background: "rgba(255,255,255,0.07)" }} />}
            </div>
          ))}
        </div>
        <svg width="20" height="20" viewBox="0 0 24 24" style={{ position: "absolute", left: cx, top: cy, filter: "drop-shadow(0 2px 4px rgba(0,0,0,.6))" }}>
          <path d="M4 2l16 9.5-7 1.8L9.5 21z" fill="#fff" stroke="#111" strokeWidth="1.4" />
        </svg>
      </div>
      <div style={{ position: "absolute", right: 10, bottom: 10, padding: "4px 9px", borderRadius: 8, background: "rgba(10,15,28,0.85)", border: `1px solid ${C.a1}55`, color: C.a1, fontFamily: MONO, fontSize: 12 }}>
        frame #{String(1200 + f).padStart(5, "0")} · H.264
      </div>
    </div>
  );
};

export const Rbi = () => {
  const f = useCurrentFrame();
  const steps = [
    "POST /browser/session → claim a slot",
    "Start per-user rbi-worker container",
    "Connect DTLS, consume video + audio",
    "First frame is a keyframe → live",
  ];
  const mediaA = [[930, 300], [860, 300]];
  const mediaB = [[600, 300], [526, 300]];
  const input = [[526, 418], [1080, 418]];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 56, top: 40 }}>
        <Pop><Chip color={C.a1}><span style={{ width: 9, height: 9, borderRadius: 5, background: C.a1, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 6)) }} />CloudVault · Browser app</Chip></Pop>
        <Pop delay={3} y={26}><div style={{ fontSize: 62, fontWeight: 880, letterSpacing: -1.8, color: C.text, marginTop: 14 }}>Remote Browser <Grad>Isolation</Grad></div></Pop>
        <Pop delay={7}><div style={{ fontSize: 23, color: C.muted, marginTop: 4 }}>A real Chrome runs in your own container. You get pixels over WebRTC, never the page's code.</div></Pop>
      </div>

      <div style={{ position: "absolute", left: 56, top: 230 }}><Pop delay={8} y={40}><RemoteScreen /></Pop></div>

      {f > 30 && <Wire x1={526} x2={930} y={300} color={C.a1} label="WebRTC" />}
      {f > 60 && <Wire x1={526} x2={1080} y={418} color={C.a2} label="input WS" below />}
      <Node x={600} y={235} w={260} color={C.a1} delay={14} active={f > 40} title="mediasoup Router" lines={["WebRTC · DTLS", "UDP / TCP 40000+", "mediasoup-client consumes"]} />
      <Node x={930} y={225} w={300} color={C.a3} delay={20} active={f > 30} title="rbi-worker container" lines={["Chrome · Playwright profile", "Xvfb + PulseAudio", "FFmpeg x11grab → H.264", "pulse → Opus · RTP"]} />
      <Node x={600} y={448} w={630} color={C.a2} delay={26} active={f > 60} title="Input path · per-session token" lines={["mouse · keys · paste · tabs · file chooser → WS /input → CDP / XTEST"]} />

      {f > 34 && [mediaA, mediaB].flatMap((path, k) => Array.from({ length: 3 }, (_, i) => (
        <Packet key={`m${k}${i}`} path={path} t={(((f - 34) / 10 + i / 3 + k * 0.5) % 1)} color={C.a1} />
      )))}
      {f > 64 && Array.from({ length: 6 }, (_, i) => (
        <Packet key={`i${i}`} path={input} t={(((f - 64) / 30 + i / 6) % 1)} color={C.a2} size={9} />
      ))}

      <div style={{ position: "absolute", left: 56, top: 590, width: 470 }}>
        {steps.map((s, i) => {
          const on = f > 30 + i * 22;
          return (
            <Pop key={s} delay={28 + i * 22} y={10}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", color: on ? C.text : C.muted, fontSize: 16, marginBottom: 7, fontFamily: MONO }}>
                <span style={{ width: 18, height: 18, borderRadius: 9, display: "grid", placeItems: "center", background: on ? C.a1 : "transparent", border: `1px solid ${C.a1}`, color: C.ink, fontSize: 12, fontWeight: 900 }}>{on ? "✓" : ""}</span>
                {s}
              </div>
            </Pop>
          );
        })}
      </div>

      <div style={{ position: "absolute", left: 570, right: 56, top: 560, display: "flex", gap: 10, flexWrap: "wrap" }}>
        {["Real-time WebRTC streaming", "Low latency", "Nothing runs on your device", "URL guard blocks private ranges", "Idle containers swept, profile kept"].map((t, i) => (
          <Pop key={t} delay={70 + i * 6} y={12}><Chip color={i % 2 ? C.a2 : C.a1} size={16}>{t}</Chip></Pop>
        ))}
      </div>
    </AbsoluteFill>
  );
};
