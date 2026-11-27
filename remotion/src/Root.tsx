import { F01ThumbA, F01ThumbB } from "./films/F01/Thumbs";
import { Composition, Folder, Still } from "remotion";
import { KitPreview } from "./compositions/KitPreview";
import { Silhouette } from "./compositions/Silhouette";
import { LongTemplate, ReelTemplate } from "./compositions/Templates";
import { StoryWorldPreview } from "./compositions/StoryWorldPreview";
import { StoryWorldGallery } from "./compositions/StoryWorldGallery";
import { Case001 } from "./episodes/E001/Case001";
import { Case001v2Storyboard, STORYBOARD_FRAMES } from "./episodes/E001v2/Storyboard";
import { Case001v2, CASE001V2_FRAMES } from "./episodes/E001v2/reel/Case001v2";
import { Case001v2Cover } from "./episodes/E001v2/Cover";
import { Case002Storyboard, CASE002_STORYBOARD_FRAMES } from "./episodes/E002/Storyboard";
import { Case002, CASE002_FRAMES } from "./episodes/E002/reel/Case002";
import { Case002Cover } from "./episodes/E002/Cover";
import { Case003, CASE003_FRAMES } from "./episodes/E003/reel/Case003";
import { Case003Cover } from "./episodes/E003/Cover";
import { SketchStyleBoard } from "./sketch/StyleBoard";
import { Sketch004Storyboard, SKETCH004_STORYBOARD_FRAMES } from "./episodes/E004/Storyboard";
import { Sketch004, SKETCH004_FRAMES } from "./episodes/E004/reel/Sketch004";
import { Sketch006Storyboard, SKETCH006_STORYBOARD_FRAMES } from "./episodes/E006/Storyboard";
import { Sketch006, SKETCH006_FRAMES } from "./episodes/E006/reel/Sketch006";
import { Sketch007, SKETCH007_FRAMES } from "./episodes/E007/reel/Sketch007";
import { Sketch008, SKETCH008_FRAMES } from "./episodes/E008/reel/Sketch008";
import { Episode005Storyboard, EPISODE005_STORYBOARD_FRAMES } from "./episodes/E005/Storyboard";
import { Episode005, EPISODE005_FRAMES } from "./episodes/E005/reel/Episode005";
import { Episode009, EPISODE009_FRAMES } from "./episodes/E009/reel/Episode009";
import { Episode009Storyboard, EPISODE009_STORYBOARD_FRAMES } from "./episodes/E009/Storyboard";
import { SilhouetteE005 } from "./compositions/SilhouetteE005";
import { F01Storyboard, F01_STORYBOARD_FRAMES } from "./films/F01/Storyboard";
import { F01RoughCut, F01_ROUGHCUT_FRAMES } from "./films/F01/roughcut/RoughCut";
import { F01AnimDemo, F01_ANIM_DEMO_FRAMES } from "./films/F01/anim/ActTemplate";
import { F01Film, F01_FILM_FRAMES, F01ColdOpen, F01Act1, F01Act2, F01Act3, F01Act4, F01Payoff, F01_COLDOPEN_FRAMES, F01_ACT1_FRAMES, F01_ACT2_FRAMES, F01_ACT3_FRAMES, F01_ACT4_FRAMES, F01_PAYOFF_FRAMES } from "./films/F01/acts/Film";

// Default format: 1080x1920 at 30 fps (reels). Long videos: 1920x1080 at 30 fps.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Sketch">
        <Still id="SketchStyleA" component={SketchStyleBoard} width={1080} height={1920} defaultProps={{ styleId: "A" as const }} />
        <Still id="SketchStyleB" component={SketchStyleBoard} width={1080} height={1920} defaultProps={{ styleId: "B" as const }} />
        <Still id="SketchStyleC" component={SketchStyleBoard} width={1080} height={1920} defaultProps={{ styleId: "C" as const }} />
        <Composition id="Sketch004" component={Sketch004} durationInFrames={SKETCH004_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Sketch004Storyboard" component={Sketch004Storyboard} durationInFrames={SKETCH004_STORYBOARD_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Sketch006" component={Sketch006} durationInFrames={SKETCH006_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Sketch006Storyboard" component={Sketch006Storyboard} durationInFrames={SKETCH006_STORYBOARD_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Sketch007" component={Sketch007} durationInFrames={SKETCH007_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Sketch008" component={Sketch008} durationInFrames={SKETCH008_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Episode005" component={Episode005} durationInFrames={EPISODE005_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Episode009" component={Episode009} durationInFrames={EPISODE009_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Episode009Storyboard" component={Episode009Storyboard} durationInFrames={EPISODE009_STORYBOARD_FRAMES} fps={30} width={1080} height={1920} />
        <Composition id="Episode005Storyboard" component={Episode005Storyboard} durationInFrames={EPISODE005_STORYBOARD_FRAMES} fps={30} width={1080} height={1920} />
        <Still id="SilhouetteE005" component={SilhouetteE005} width={2620} height={2480} />
        <Still id="SketchStyleD" component={SketchStyleBoard} width={1080} height={1920} defaultProps={{ styleId: "D" as const }} />
      </Folder>
      <Folder name="Kit">
        <Composition
          id="KitPreview"
          component={KitPreview}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false, caseNumber: 14, tease: "The flying cow" }}
        />
        <Still id="Silhouette" component={Silhouette} width={3400} height={2480} />
      </Folder>
      <Folder name="Case001">
        <Composition
          id="Case001"
          component={Case001}
          durationInFrames={788}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false }}
        />
        <Composition
          id="StoryWorldPreview"
          component={StoryWorldPreview}
          durationInFrames={720}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false, caseNumber: 1, tease: "Why no brown?" }}
        />
        <Composition
          id="StoryWorldGallery"
          component={StoryWorldGallery}
          durationInFrames={90}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Case001v2">
        <Still id="Case001v2Cover" component={Case001v2Cover} width={1080} height={1920} defaultProps={{ guides: false }} />
        <Composition
          id="Case001v2"
          component={Case001v2}
          durationInFrames={CASE001V2_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false }}
        />
        {/* storyboard: frame N = scene N+1, one key frame per scene (render as an image sequence) */}
        <Composition
          id="Case001v2Storyboard"
          component={Case001v2Storyboard}
          durationInFrames={STORYBOARD_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false }}
        />
      </Folder>
      <Folder name="Case002">
        <Still id="Case002Cover" component={Case002Cover} width={1080} height={1920} defaultProps={{ guides: false }} />
        <Composition
          id="Case002"
          component={Case002}
          durationInFrames={CASE002_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false }}
        />
        {/* storyboard: one key frame per beat (frame N = SCENE_DEFS[N]); render as an image sequence */}
        <Composition
          id="Case002Storyboard"
          component={Case002Storyboard}
          durationInFrames={CASE002_STORYBOARD_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false }}
        />
      </Folder>
      <Folder name="Case003">
        <Still id="Case003Cover" component={Case003Cover} width={1080} height={1920} defaultProps={{ guides: false }} />
        <Composition
          id="Case003"
          component={Case003}
          durationInFrames={CASE003_FRAMES}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: false }}
        />
        {/* storyboard: stills of Case003 at storyboard.ts SB_SCENES frames (render-case003.sh storyboard) */}
      </Folder>
      <Folder name="FilmF01">
        {/* storyboard: frame N = films/F01/storyboard.json frames[N] (SB01-SB49, T1, T2); render-f01-storyboard.sh */}
        <Composition id="F01Storyboard" component={F01Storyboard} durationInFrames={F01_STORYBOARD_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ badge: true }} />
        {/* rough cut / animatic (stage 6): timing from roughcut/timing.ts (generated); scripts/render-f01-roughcut.sh */}
        <Still id="F01ThumbA" component={F01ThumbA} width={1920} height={1080} />
        <Still id="F01ThumbB" component={F01ThumbB} width={1920} height={1080} />
        <Composition id="F01RoughCut" component={F01RoughCut} durationInFrames={F01_ROUGHCUT_FRAMES} fps={30} width={1920} height={1080} defaultProps={{ review: true }} />
        {/* animation foundations demo + act template (rows 3-6, cold-open door gag): films/F01/anim/ActTemplate.tsx */}
        <Composition id="F01AnimDemo" component={F01AnimDemo} durationInFrames={F01_ANIM_DEMO_FRAMES} fps={30} width={1920} height={1080} />
        {/* animated film, one file per act: films/F01/acts/ (each act builder owns only its own file + acts/<act>/) */}
        <Composition id="F01ColdOpen" component={F01ColdOpen} durationInFrames={F01_COLDOPEN_FRAMES} fps={30} width={1920} height={1080} />
        <Composition id="F01Act1" component={F01Act1} durationInFrames={F01_ACT1_FRAMES} fps={30} width={1920} height={1080} />
        <Composition id="F01Act2" component={F01Act2} durationInFrames={F01_ACT2_FRAMES} fps={30} width={1920} height={1080} />
        <Composition id="F01Act3" component={F01Act3} durationInFrames={F01_ACT3_FRAMES} fps={30} width={1920} height={1080} />
        <Composition id="F01Act4" component={F01Act4} durationInFrames={F01_ACT4_FRAMES} fps={30} width={1920} height={1080} />
        <Composition id="F01Payoff" component={F01Payoff} durationInFrames={F01_PAYOFF_FRAMES} fps={30} width={1920} height={1080} />
        <Composition id="F01Film" component={F01Film} durationInFrames={F01_FILM_FRAMES} fps={30} width={1920} height={1080} />
      </Folder>
      <Folder name="Templates">
        <Composition
          id="ReelTemplate"
          component={ReelTemplate}
          durationInFrames={900}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ showSafeZone: true }}
        />
        <Composition
          id="LongTemplate"
          component={LongTemplate}
          durationInFrames={1800}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ showSafeZone: false }}
        />
      </Folder>
    </>
  );
};
