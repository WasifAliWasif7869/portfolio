import React from "react";
import { registerRoot, Composition } from "remotion";
import { Reel, REEL_FRAMES } from "./Reel.jsx";
import { Proto, PROTO, seriesFrames } from "./v2/Proto.jsx";
import { Reel2, REEL2_FRAMES } from "./v2/Reel2.jsx";

const Root = () => (
  <>
    <Composition id="Reel" component={Reel} durationInFrames={REEL_FRAMES} fps={30} width={1280} height={800} />
    <Composition id="Reel2" component={Reel2} durationInFrames={REEL2_FRAMES} fps={30} width={1920} height={1200} />
    <Composition id="Proto" component={Proto} durationInFrames={seriesFrames(PROTO)} fps={30} width={1280} height={800} />
  </>
);

registerRoot(Root);
