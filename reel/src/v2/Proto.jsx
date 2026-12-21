import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { C, FONT } from "./theme.js";
import { prepare, ShotFrame, ShotSide, ShotBleed, ShotSplit } from "./Shot.jsx";
import { Backdrop, Intro, ProductTitle, Rbi, Outro } from "./scenes.jsx";
import { whip, cursorIris } from "./transitions.jsx";
import { autoSegments } from "./timeline.js";

const CV = { product: "CloudVault", accent: C.a1, url: "cloud-vault-user.wasifali.net/my-files" };

const searchEvents = [
  { t: 0.7, type: "click", x: 136, y: 300, label: "Open Smart Search" },
  { t: 3.9, type: "click", x: 706, y: 108, label: "Describe it in plain words", noCallout: true },
  { t: 4.2, type: "type-start", x: 706, y: 108, label: "“a bee collecting honey on a flower”" },
  { t: 7.6, type: "type-end", x: 706, y: 108 },
  { t: 8.0, type: "wait-start" },
  { t: 9.3, type: "wait-end" },
  { t: 10.0, type: "move", x: 1080, y: 225, label: "Strong match · 90%", focus: true, callout: true },
];

const chatEvents = [
  { t: 1.0, type: "click", x: 136, y: 420, label: "Open Chat with AI" },
  { t: 2.4, type: "type-start", x: 700, y: 790, label: "Ask about your files" },
  { t: 5.6, type: "type-end", x: 700, y: 790 },
  { t: 6.0, type: "stream-start" },
  { t: 60.0, type: "first-token", x: 600, y: 300 },
  { t: 62.5, type: "stream-end" },
];

const search = prepare({ ...CV, src: "cv/search.mp4", events: searchEvents, segs: autoSegments(searchEvents, { from: 0.3, to: 13.4 }), title: "Smart Search", sub: "Find a video by what happens in it", step: "02", points: ["Text, image, audio & video", "Qdrant vectors", "Jump to the exact moment"] });
const chat = prepare({ ...CV, src: "cv/chat.mp4", events: chatEvents, segs: autoSegments(chatEvents, { from: 0.5, to: 63.2, fast: 12 }), title: "Chat with AI", sub: "Tool-calling over your own files", step: "03" });
const analytics = prepare({ ...CV, src: "cv/analytics.mp4", events: [{ t: 3.0, type: "click", x: 556 * 1.6, y: 428 * 1.6 - 30, label: "90 days" }], segs: [[1.5, 9.4, 1.2]], title: "Analytics", sub: "Storage, growth and ingestion", step: "04" });

const T = (n) => linearTiming({ durationInFrames: n });

export const PROTO = [
  { frames: 70, el: <Intro flashes={[{ src: "cv/search.mp4", t: 10, accent: C.a1 }, { src: "cv/chat.mp4", t: 61, accent: C.a2 }, { src: "cv/analytics.mp4", t: 5, accent: C.a3 }, { src: "cv/upload.mp4", t: 6, accent: C.a1 }]} /> },
  { frames: 60, el: <ProductTitle eyebrow="Hobby project · open source" name="CloudVault" accent={C.a1} line="A cloud desktop for your files." chips={["Express 5", "BullMQ", "Redis", "Qdrant", "WebRTC"]} bg="cv/search.mp4" bgFrom={10} />, tr: [slide({ direction: "from-right" }), springTiming({ config: { damping: 200 }, durationInFrames: 16 })] },
  { frames: search.frames, el: <ShotSide shot={search} />, tr: [whip(), T(12)] },
  { frames: chat.frames, el: <ShotFrame shot={chat} />, tr: [cursorIris({ x: 900, y: 420 }), T(16)] },
  { frames: analytics.frames, el: <ShotBleed shot={analytics} />, tr: [clockWipe({ width: 1280, height: 800 }), T(18)] },
  { frames: 120, el: <ShotSplit left={search} right={analytics} title="Find it, then measure it" sub="Two apps, one desktop" accent={C.a1} />, tr: [slide({ direction: "from-bottom" }), T(14)] },
  { frames: 210, el: <Rbi />, tr: [whip({ direction: "left" }), T(12)] },
  { frames: 110, el: <Outro tiles={[{ src: "cv/search.mp4", t: 11 }, { src: "cv/chat.mp4", t: 62 }, { src: "cv/analytics.mp4", t: 5 }]} />, tr: [slide({ direction: "from-top" }), T(14)] },
];

export const seriesFrames = (list) => list.reduce((t, s) => t + s.frames - (s.tr ? s.tr[1].getDurationInFrames({ fps: 30 }) : 0), 0);

export const STAGE_W = 1280;
export const STAGE_H = 800;

export const Series = ({ list, scale = 1 }) => (
  <AbsoluteFill style={{ background: C.ink }}>
  <div style={{ position: "absolute", left: 0, top: 0, width: STAGE_W, height: STAGE_H, transform: `scale(${scale})`, transformOrigin: "0 0", overflow: "hidden", fontFamily: FONT, color: C.text, WebkitFontSmoothing: "antialiased", textRendering: "geometricPrecision" }}>
    <Backdrop />
    <TransitionSeries>
      {list.flatMap((s, i) => {
        const out = [];
        if (s.tr) out.push(<TransitionSeries.Transition key={`t${i}`} presentation={s.tr[0]} timing={s.tr[1]} />);
        out.push(<TransitionSeries.Sequence key={`s${i}`} durationInFrames={s.frames}>{s.el}</TransitionSeries.Sequence>);
        return out;
      })}
    </TransitionSeries>
  </div>
  </AbsoluteFill>
);

export const Proto = () => <Series list={PROTO} />;
