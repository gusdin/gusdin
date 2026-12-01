import { Composition, Folder } from "remotion";
import { HookScene } from "./HookScene";
import { ScienceScene } from "./ScienceScene";
import { BridgeScene } from "./BridgeScene";
import { ProductScene } from "./ProductScene";
import { TiktokVideo } from "./TiktokVideo";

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
  </>
);
