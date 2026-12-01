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
    <TransitionSeries.Sequence name="Opening" durationInFrames={150}>
      <YTOpeningScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="Infrared" durationInFrames={270}>
      <YTInfraredScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="ThermalSplit" durationInFrames={210}>
      <YTThermalSplitScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="Snake" durationInFrames={270}>
      <YTSnakeScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="PlotTwist" durationInFrames={360}>
      <YTPlotTwistScene />
    </TransitionSeries.Sequence>

    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: T })}
    />

    <TransitionSeries.Sequence name="EndLoop" durationInFrames={255}>
      <YTEndLoopScene />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
