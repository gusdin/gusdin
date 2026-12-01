import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { YTOpeningScene } from "./YTOpeningScene";
import { YTInfraredScene } from "./YTInfraredScene";
import { YTThermalSplitScene } from "./YTThermalSplitScene";
import { YTSnakeScene } from "./YTSnakeScene";
import { YTPlotTwistScene } from "./YTPlotTwistScene";
import { YTEndLoopScene } from "./YTEndLoopScene";

const T = 15; // transition frames

export const YoutubeVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Opening" durationInFrames={90}>
      <YTOpeningScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="Infrared" durationInFrames={210}>
      <YTInfraredScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="ThermalSplit" durationInFrames={150}>
      <YTThermalSplitScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="Snake" durationInFrames={180}>
      <YTSnakeScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="PlotTwist" durationInFrames={150}>
      <YTPlotTwistScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="EndLoop" durationInFrames={120}>
      <YTEndLoopScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
