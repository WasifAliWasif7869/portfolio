import React from "react";
import { AbsoluteFill } from "remotion";

const Whip = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const dir = passedProps.direction === "left" ? -1 : 1;
  const p = presentationProgress;
  const exiting = presentationDirection === "exiting";
  const x = exiting ? -dir * p * 100 : dir * (1 - p) * 100;
  const blur = Math.sin(p * Math.PI) * 26;
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}%)`, filter: `blur(${blur}px)`, opacity: exiting ? 1 - p * 0.3 : 0.7 + p * 0.3 }}>
      {children}
    </AbsoluteFill>
  );
};

export const whip = (props = {}) => ({ component: Whip, props });

const CursorIris = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { x, y } = passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill style={{ transform: `scale(${1 + presentationProgress * 0.25})`, transformOrigin: `${x}px ${y}px`, filter: `brightness(${1 - presentationProgress * 0.5})` }}>{children}</AbsoluteFill>;
  }
  const r = Math.pow(presentationProgress, 1.6) * 1600;
  return <AbsoluteFill style={{ clipPath: `circle(${r}px at ${x}px ${y}px)` }}>{children}</AbsoluteFill>;
};

export const cursorIris = (props) => ({ component: CursorIris, props });

const Zoom = ({ children, presentationDirection, presentationProgress }) => {
  const p = presentationProgress;
  const exiting = presentationDirection === "exiting";
  const s = exiting ? 1 + p * 0.6 : 0.75 + p * 0.25;
  return <AbsoluteFill style={{ transform: `scale(${s})`, opacity: exiting ? 1 - p : p, filter: `blur(${exiting ? p * 10 : (1 - p) * 10}px)` }}>{children}</AbsoluteFill>;
};

export const zoomThrough = () => ({ component: Zoom, props: {} });
