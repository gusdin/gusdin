import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { HookScene } from "./HookScene";
import { ScienceScene } from "./ScienceScene";
import { BridgeScene } from "./BridgeScene";
import { ProductScene } from "./ProductScene";

const TRANSITION_DURATION = 15;

export const TiktokVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Hook" durationInFrames={240}>
      <HookScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
    />

    <TransitionSeries.Sequence name="Science" durationInFrames={390}>
      <ScienceScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
    />

    <TransitionSeries.Sequence name="Bridge" durationInFrames={150}>
      <BridgeScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
    />

    <TransitionSeries.Sequence name="Product" durationInFrames={300}>
      <ProductScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
