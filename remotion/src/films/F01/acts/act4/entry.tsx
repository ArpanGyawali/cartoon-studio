// Act-only Remotion entry: renders Act 4 without loading the other acts (they are built in parallel).
import { Composition, registerRoot } from "remotion";
import { F01Act4, F01_ACT4_FRAMES } from "../Act4";

registerRoot(() => <Composition id="F01Act4" component={F01Act4} durationInFrames={F01_ACT4_FRAMES} fps={30} width={1920} height={1080} />);
