// Act 2 only (fast, isolated bundle for stills and renders; not part of Root).
import React from "react";
import { Composition, registerRoot } from "remotion";
import { F01Act2, F01_ACT2_FRAMES } from "../Act2";
const Root: React.FC = () => <Composition id="F01Act2" component={F01Act2} durationInFrames={F01_ACT2_FRAMES} fps={30} width={1920} height={1080} />;
registerRoot(Root);
