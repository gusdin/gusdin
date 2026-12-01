import { Composition, Folder } from "remotion";
import { HookScene } from "./HookScene";
import { ScienceScene } from "./ScienceScene";
import { BridgeScene } from "./BridgeScene";
import { ProductScene } from "./ProductScene";
import { TiktokVideo } from "./TiktokVideo";
import { YTOpeningScene } from "./youtube/YTOpeningScene";
import { YTInfraredScene } from "./youtube/YTInfraredScene";
import { YTThermalSplitScene } from "./youtube/YTThermalSplitScene";
import { YTSnakeScene } from "./youtube/YTSnakeScene";
import { YTPlotTwistScene } from "./youtube/YTPlotTwistScene";
import { YTEndLoopScene } from "./youtube/YTEndLoopScene";
import { YoutubeVideo } from "./youtube/YoutubeVideo";

// 9:16 TikTok format, 30fps
const W = 1080;
const H = 1920;
const FPS = 30;

export const RemotionRoot = () => (
  <>
    <Folder name="TiktokSainsGadget-Scenes">
      <Composition
        id="HookScene"
        component={HookScene}
        width={W}
        height={H}
        fps={FPS}
        durationInFrames={240}
      />
      <Composition
        id="ScienceScene"
        component={ScienceScene}
        width={W}
        height={H}
        fps={FPS}
        durationInFrames={390}
      />
      <Composition
        id="BridgeScene"
        component={BridgeScene}
        width={W}
        height={H}
        fps={FPS}
        durationInFrames={150}
      />
      <Composition
        id="ProductScene"
        component={ProductScene}
        width={W}
        height={H}
        fps={FPS}
        durationInFrames={300}
      />
    </Folder>

    {/* Main full video: 240+390+150+300 - 3*15 (transitions) = 1035 frames ~34.5s */}
    <Composition
      id="TiktokVideo"
      component={TiktokVideo}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={1035}
    />

    <Folder name="YoutubeShorts-Scenes">
      <Composition id="YTOpening" component={YTOpeningScene} width={W} height={H} fps={FPS} durationInFrames={90} />
      <Composition id="YTInfrared" component={YTInfraredScene} width={W} height={H} fps={FPS} durationInFrames={210} />
      <Composition id="YTThermalSplit" component={YTThermalSplitScene} width={W} height={H} fps={FPS} durationInFrames={150} />
      <Composition id="YTSnake" component={YTSnakeScene} width={W} height={H} fps={FPS} durationInFrames={180} />
      <Composition id="YTPlotTwist" component={YTPlotTwistScene} width={W} height={H} fps={FPS} durationInFrames={150} />
      <Composition id="YTEndLoop" component={YTEndLoopScene} width={W} height={H} fps={FPS} durationInFrames={120} />
    </Folder>

    {/* YouTube Shorts: 90+210+150+180+150+120 - 5*15 = 825 frames ~27.5s */}
    <Composition
      id="YoutubeShorts"
      component={YoutubeVideo}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={825}
    />
  </>
);
