// Render entry with only the cold open and the payoff (so another act's work in progress cannot break these renders).
// scripts/render-f01-coldopen.sh uses it; the film itself goes through src/index.ts as usual.
import React from "react";
import { Composition, registerRoot } from "remotion";
import { F01ColdOpen, F01_COLDOPEN_FRAMES } from "../ColdOpen";
import { F01Payoff, F01_PAYOFF_FRAMES } from "../Payoff";

const Root: React.FC = () => (
  <>
    <Composition id="F01ColdOpen" component={F01ColdOpen} durationInFrames={F01_COLDOPEN_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="F01Payoff" component={F01Payoff} durationInFrames={F01_PAYOFF_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
