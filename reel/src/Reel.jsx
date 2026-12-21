import {
  AbsoluteFill, Sequence, Img, OffthreadVideo, staticFile,
  useCurrentFrame, useVideoConfig, interpolate, spring, Easing,
} from "remotion";

const C = { ink: "#0a0f1c", panel: "rgba(22,28,46,0.78)", line: "#27304a", text: "#e6ebf5", muted: "#a3adc4", a1: "#5eead4", a2: "#818cf8", a3: "#c084fc" };
const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Inter, sans-serif";
const MONO = "'SF Mono', ui-monospace, Menlo, monospace";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

const Backdrop = () => {
  const f = useCurrentFrame();
  const orb = (x, y, size, color, speed, phase) => ({
    position: "absolute", left: x + Math.sin(f / speed + phase) * 60, top: y + Math.cos(f / (speed * 1.3) + phase) * 40,
    width: size, height: size, borderRadius: "50%", background: color, filter: "blur(120px)", opacity: 0.35,
  });
  return (
    <AbsoluteFill style={{ background: C.ink, overflow: "hidden" }}>
      <div style={orb(-160, -200, 620, C.a2, 70, 0)} />
      <div style={orb(820, 380, 560, C.a1, 85, 2)} />
      <div style={orb(380, 520, 480, C.a3, 95, 4)} />
      <AbsoluteFill style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "28px 28px",
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
      }} />
    </AbsoluteFill>
  );
};

const Enter = ({ children, delay = 0, y = 24, dur = 14 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - delay, fps, config: { damping: 200 }, durationInFrames: dur });
  return <div style={{ opacity: s, transform: `translateY(${(1 - s) * y}px)` }}>{children}</div>;
};

const Chip = ({ children, color = C.a1 }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 999,
    border: `1px solid ${color}55`, background: `${color}14`, color, fontSize: 18, fontWeight: 600, letterSpacing: 0.2,
  }}>{children}</span>
);

const Gradient = ({ children }) => (
  <span style={{ background: `linear-gradient(90deg, ${C.a1}, ${C.a2}, ${C.a3})`, WebkitBackgroundClip: "text", color: "transparent" }}>{children}</span>
);

const Cut = ({ children, len }) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const outP = interpolate(f, [len - 5, len], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: Math.min(inP, outP), transform: `scale(${1.035 - inP * 0.035})` }}>{children}</AbsoluteFill>
  );
};

const Frame = ({ url, children, product, accent }) => (
  <div style={{
    position: "absolute", left: 70, right: 70, top: 92, bottom: 128, borderRadius: 16, overflow: "hidden",
    border: `1px solid ${C.line}`, background: "#0d1322",
    boxShadow: `0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), 0 0 80px ${accent}22`,
  }}>
    <div style={{ height: 38, display: "flex", alignItems: "center", gap: 8, padding: "0 14px", background: "#111827", borderBottom: `1px solid ${C.line}` }}>
      {["#f87171", "#fbbf24", "#34d399"].map((c) => <span key={c} style={{ width: 11, height: 11, borderRadius: 6, background: c, opacity: 0.85 }} />)}
      <span style={{ marginLeft: 14, flex: 1, maxWidth: 560, padding: "5px 12px", borderRadius: 8, background: "#0a0f1c", color: C.muted, fontSize: 14, fontFamily: MONO }}>{url}</span>
      <span style={{ marginLeft: "auto", color: accent, fontSize: 14, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase" }}>{product}</span>
    </div>
    <div style={{ position: "absolute", top: 38, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>{children}</div>
  </div>
);

const Caption = ({ title, sub, accent }) => (
  <div style={{ position: "absolute", left: 70, right: 70, bottom: 34, display: "flex", alignItems: "flex-end", gap: 18 }}>
    <Enter delay={3} y={18}>
      <div style={{ width: 6, height: 62, borderRadius: 4, background: `linear-gradient(${accent}, ${C.a2})` }} />
    </Enter>
    <div>
      <Enter delay={4} y={18}><div style={{ fontSize: 36, fontWeight: 800, color: C.text, letterSpacing: -0.6 }}>{title}</div></Enter>
      <Enter delay={8} y={14}><div style={{ fontSize: 19, color: C.muted, marginTop: 4 }}>{sub}</div></Enter>
    </div>
  </div>
);

const KenBurns = ({ src, len, from = [0.5, 0.5], zoom = 1.08 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, len], [1.0, zoom], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", transform: `scale(${s})`, transformOrigin: `${from[0] * 100}% ${from[1] * 100}%` }} />;
};

const Still = ({ len, src, url, product, accent, title, sub, focus, zoom }) => (
  <Cut len={len}>
    <Frame url={url} product={product} accent={accent}><KenBurns src={src} len={len} from={focus} zoom={zoom} /></Frame>
    <Caption title={title} sub={sub} accent={accent} />
  </Cut>
);

const Clip = ({ len, src, start, rate, url, product, accent, title, sub }) => (
  <Cut len={len}>
    <Frame url={url} product={product} accent={accent}>
      <OffthreadVideo src={staticFile(src)} trimBefore={Math.round(start * 30)} playbackRate={rate} muted
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
    </Frame>
    <Caption title={title} sub={sub} accent={accent} />
  </Cut>
);

const Title = ({ len, eyebrow, name, line, chips, accent }) => {
  const f = useCurrentFrame();
  const sweep = interpolate(f, [0, 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Cut len={len}>
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 120px" }}>
        <Enter><div style={{ color: accent, fontSize: 20, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>{eyebrow}</div></Enter>
        <div style={{ height: 4, width: 220 * sweep, margin: "18px 0 22px", borderRadius: 4, background: `linear-gradient(90deg, ${accent}, ${C.a2})` }} />
        <Enter delay={2} y={30}><div style={{ fontSize: 96, fontWeight: 850, color: C.text, letterSpacing: -2.5, lineHeight: 1 }}>{name}</div></Enter>
        <Enter delay={6}><div style={{ fontSize: 30, color: C.muted, marginTop: 18, maxWidth: 900, lineHeight: 1.3 }}>{line}</div></Enter>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 30 }}>
          {chips.map((c, i) => <Enter key={c} delay={10 + i * 2} y={12}><Chip color={i % 2 ? C.a2 : accent}>{c}</Chip></Enter>)}
        </div>
      </AbsoluteFill>
    </Cut>
  );
};

const Intro = ({ len }) => {
  const f = useCurrentFrame();
  const words = ["Three", "products.", "Built", "end", "to", "end."];
  return (
    <Cut len={len}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <Enter><div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: C.a1, fontWeight: 700 }}>Wasif Ali · Senior Full-Stack Engineer</div></Enter>
        <div style={{ marginTop: 26, fontSize: 92, fontWeight: 850, letterSpacing: -2.5, color: C.text, maxWidth: 1100, lineHeight: 1.05 }}>
          {words.map((w, i) => {
            const p = interpolate(f, [6 + i * 3, 14 + i * 3], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
            return <span key={i} style={{ display: "inline-block", marginRight: 22, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>{i >= 4 ? <Gradient>{w}</Gradient> : w}</span>;
          })}
        </div>
        <Enter delay={30}><div style={{ marginTop: 28, fontSize: 26, color: C.muted }}>MERN · Next.js · Redis · BullMQ · WebRTC · AI</div></Enter>
      </AbsoluteFill>
    </Cut>
  );
};

const Node = ({ x, y, w, h, title, lines, color, delay }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
    <Enter delay={delay} y={20}>
      <div style={{ height: h, borderRadius: 18, border: `1px solid ${color}66`, background: C.panel, boxShadow: `0 0 60px ${color}25`, padding: "20px 22px", boxSizing: "border-box" }}>
        <div style={{ color, fontSize: 15, fontWeight: 700, letterSpacing: 1.6, textTransform: "uppercase" }}>{title}</div>
        {lines.map((l) => <div key={l} style={{ color: C.text, fontSize: 21, marginTop: 9, fontWeight: 600 }}>{l}</div>)}
      </div>
    </Enter>
  </div>
);

const Flow = ({ x1, x2, y, color, dir, label, delay, speed = 24 }) => {
  const f = useCurrentFrame();
  const show = interpolate(f, [delay, delay + 10], [0, 1], clamp);
  const dots = Array.from({ length: 5 }, (_, i) => {
    const t = (((f - delay) / speed + i / 5) % 1 + 1) % 1;
    const x = dir > 0 ? x1 + (x2 - x1) * t : x2 - (x2 - x1) * t;
    return <div key={i} style={{ position: "absolute", left: x - 6, top: y - 6, width: 12, height: 12, borderRadius: 3, background: color, boxShadow: `0 0 14px ${color}`, opacity: show * Math.sin(t * Math.PI) }} />;
  });
  return (
    <>
      <div style={{ position: "absolute", left: x1, top: y - 1, width: (x2 - x1) * show, height: 2, background: `linear-gradient(90deg, ${color}00, ${color}aa, ${color}00)` }} />
      {dots}
      <div style={{ position: "absolute", left: x1, width: x2 - x1, top: y + 12, textAlign: "center", color, fontSize: 15, fontWeight: 700, fontFamily: MONO, opacity: show }}>{label}</div>
    </>
  );
};

const Rbi = ({ len }) => {
  const f = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <Cut len={len}>
      <div style={{ position: "absolute", left: 70, top: 56 }}>
        <Enter><div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Chip color={C.a1}><span style={{ width: 9, height: 9, borderRadius: 5, background: C.a1, opacity: 0.4 + pulse * 0.6 }} />CloudVault · Browser app</Chip>
        </div></Enter>
        <Enter delay={3} y={26}><div style={{ fontSize: 68, fontWeight: 850, letterSpacing: -1.8, color: C.text, marginTop: 18 }}>Remote Browser <Gradient>Isolation</Gradient></div></Enter>
        <Enter delay={7}><div style={{ fontSize: 25, color: C.muted, marginTop: 8 }}>The web runs in an isolated cloud container and streams to you in real time over WebRTC.</div></Enter>
      </div>

      <Node x={70} y={330} w={290} h={196} color={C.a2} delay={10} title="Your browser" lines={["mediasoup-client", "Video in, no page code", "runs on your device"]} />
      <Node x={480} y={310} w={320} h={236} color={C.a1} delay={16} title="mediasoup SFU" lines={["WebRTC transport", "Low-latency H.264", "Media over UDP / TCP"]} />
      <Node x={920} y={330} w={290} h={196} color={C.a3} delay={22} title="Isolated Chrome" lines={["One container per user", "Xvfb + FFmpeg capture", "Profile kept, idle sweep"]} />

      <Flow x1={360} x2={480} y={392} color={C.a1} dir={-1} label="video" delay={26} speed={18} />
      <Flow x1={800} x2={920} y={392} color={C.a1} dir={-1} label="H.264" delay={26} speed={18} />
      <Flow x1={360} x2={920} y={600} color={C.a3} dir={1} label="mouse · keys · paste → token-gated input WebSocket" delay={34} speed={30} />

      <div style={{ position: "absolute", left: 70, right: 70, bottom: 44, display: "flex", gap: 12, flexWrap: "wrap" }}>
        {["Real-time WebRTC streaming", "Low latency", "Zero local execution", "URL guard blocks private ranges", "Downloads land in your vault"].map((t, i) => (
          <Enter key={t} delay={40 + i * 4} y={12}><Chip color={i % 2 ? C.a2 : C.a1}>{t}</Chip></Enter>
        ))}
      </div>
    </Cut>
  );
};

const Outro = ({ len }) => (
  <Cut len={len}>
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <Enter><div style={{ fontSize: 24, color: C.a1, letterSpacing: 4, fontWeight: 700, textTransform: "uppercase" }}>3.5 years · one stack · shipped to production</div></Enter>
      <Enter delay={4} y={30}><div style={{ fontSize: 100, fontWeight: 850, letterSpacing: -3, color: C.text, marginTop: 20 }}>Wasif <Gradient>Ali</Gradient></div></Enter>
      <Enter delay={8}><div style={{ fontSize: 30, color: C.muted, marginTop: 10 }}>Senior Full-Stack MERN Engineer</div></Enter>
      <div style={{ display: "flex", gap: 10, marginTop: 34, justifyContent: "center", flexWrap: "wrap", maxWidth: 1000 }}>
        {["Performance", "SaaS", "Redis caching", "BullMQ queues", "Observability", "CI/CD", "AI-driven engineering"].map((c, i) => (
          <Enter key={c} delay={12 + i * 2} y={12}><Chip color={i % 2 ? C.a2 : C.a1}>{c}</Chip></Enter>
        ))}
      </div>
      <Enter delay={28}><div style={{ marginTop: 40, fontSize: 30, fontFamily: MONO, color: C.text }}>wasifali.net</div></Enter>
    </AbsoluteFill>
  </Cut>
);

const PP = { product: "Prompt Privacy", accent: C.a2 };
const CV = { product: "CloudVault", accent: C.a1, url: "cloud-vault-user.wasifali.net/my-files" };
const SS = { product: "StockSync", accent: C.a3 };

const SCENES = [
  [75, (l) => <Intro len={l} />],
  [48, (l) => <Title len={l} eyebrow="Work SaaS · Spark AI" name="Prompt Privacy" accent={C.a2} line="Secure enterprise AI workspace: chat, agents, governance." chips={["Monorepo: user + admin portals", "5 shared packages", "Next.js 16 · React 19", "Streaming AI chat"]} />],
  [40, (l) => <Still len={l} {...PP} src="pp/chat.png" url="console.promptprivacy.com/chat/assistant" title="Streaming AI chat" sub="Private by default. Prompts redacted in this reel." focus={[0.6, 0.4]} />],
  [40, (l) => <Still len={l} {...PP} src="pp/agent-marketplace.png" url="console.promptprivacy.com/agent-studio/agent-marketplace" title="Agent marketplace" sub="Build, share and run AI agents" focus={[0.5, 0.2]} />],
  [40, (l) => <Still len={l} {...PP} src="pp/roles.png" url="console.promptprivacy.com/account/iam/users/manage-roles" title="Roles & permissions" sub="Per-tenant IAM in the admin console" focus={[0.3, 0.3]} />],
  [40, (l) => <Still len={l} {...PP} src="pp/logs.png" url="console.promptprivacy.com/account/logs" title="Audit logs" sub="Every action traceable" focus={[0.5, 0.3]} />],
  [48, (l) => <Title len={l} eyebrow="Hobby project · open source" name="CloudVault" accent={C.a1} line="A cloud desktop for your files: search by meaning, chat with AI, browse in isolation." chips={["Express 5", "BullMQ workers", "Redis", "Qdrant vectors", "WebRTC"]} />],
  [118, (l) => <Clip len={l} {...CV} src="cv/upload.mp4" start={1.6} rate={2.2} title="Upload" sub="Resumable multipart uploads straight to R2" />],
  [144, (l) => <Clip len={l} {...CV} src="cv/search.mp4" start={1.6} rate={2.4} title="Smart Search" sub="Find a video by what happens in it, not by its name" />],
  [96, (l) => <Clip len={l} {...CV} src="cv/chat.mp4" start={1.8} rate={2.6} title="Chat with AI" sub="Tool-calling over your own files" />],
  [72, (l) => <Clip len={l} {...CV} src="cv/chat.mp4" start={59.9} rate={1} title="Answers from your vault" sub="Groq → OpenRouter fallback chain" />],
  [84, (l) => <Clip len={l} {...CV} src="cv/analytics.mp4" start={1.6} rate={1.8} title="Analytics" sub="Storage, growth and ingestion at a glance" />],
  [210, (l) => <Rbi len={l} />],
  [48, (l) => <Title len={l} eyebrow="Client project · in production" name="StockSync" accent={C.a3} line="Inventory, sales and profit for a live retail business. Demo data shown." chips={["Next.js", "Prisma · Postgres", "RBAC", "Audit logs", "Push-to-deploy"]} />],
  [38, (l) => <Still len={l} {...SS} src="ss/dashboard.png" url="localhost:3007/dashboard" title="Admin dashboard" sub="Revenue, stock and alerts in one view" focus={[0.5, 0.3]} />],
  [38, (l) => <Still len={l} {...SS} src="ss/profit.png" url="localhost:3007/dashboard/reports/profit" title="Profit & loss" sub="Revenue, COGS and margin trend" focus={[0.5, 0.3]} />],
  [38, (l) => <Still len={l} {...SS} src="ss/roles.png" url="localhost:3007/dashboard/users" title="Role-based access" sub="Admin, manager and staff permissions" focus={[0.4, 0.3]} />],
  [38, (l) => <Still len={l} {...SS} src="ss/audit.png" url="localhost:3007/dashboard/audit" title="Audit logs" sub="Append-only: who changed what" focus={[0.5, 0.3]} />],
  [38, (l) => <Still len={l} {...SS} src="ss/storefront.png" url="localhost:3007" title="Public storefront" sub="Catalog served from the same stock" focus={[0.5, 0.2]} />],
  [110, (l) => <Outro len={l} />],
];

export const REEL_FRAMES = SCENES.reduce((t, [l]) => t + l, 0);

export const Reel = ({ poster }) => {
  let from = 0;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: C.text }}>
      <Backdrop />
      {poster ? (
        <Sequence from={-30}><Intro len={75} /></Sequence>
      ) : SCENES.map(([len, render], i) => {
        const seq = <Sequence key={i} from={from} durationInFrames={len}>{render(len)}</Sequence>;
        from += len;
        return seq;
      })}
    </AbsoluteFill>
  );
};
