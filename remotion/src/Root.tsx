import { Composition, Folder, Still } from "remotion";
import { KitPreview } from "./compositions/KitPreview";
import { Silhouette } from "./compositions/Silhouette";
import { LongTemplate, ReelTemplate } from "./compositions/Templates";
import { StoryWorldPreview } from "./compositions/StoryWorldPreview";
import { StoryWorldGallery } from "./compositions/StoryWorldGallery";
import { Case001 } from "./episodes/E001/Case001";

// Default format: 1080x1920 at 30 fps (reels). Long videos: 1920x1080 at 30 fps.
export const RemotionRoot: React.FC = () => {
  return (
    <>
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
