import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FilmGrain, SeriesBadge, Vignette, Watermark } from "./shared";

const TEXT_STYLE = {
  fontSize: 72,
  fontWeight: 900,
  fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
  color: "white" as const,
  textTransform: "uppercase" as const,
  WebkitTextStroke: "2px #000",
  lineHeight: 1.1,
  textAlign: "center" as const,
};

const CYAN = "#00e5ff";

export const YTEndLoopScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const dur = 4 * fps; // 120 frames

  const text1In = interpolate(frame, [0, fps * 0.8], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const text2In = interpolate(frame, [fps * 1, fps * 2], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Fade to black at the end for seamless loop
  const fadeToBlack = interpolate(frame, [fps * 3, dur], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 1, 1),
  });

  // Silhouette re-appears (same as opening)
  const silhouetteIn = interpolate(frame, [fps * 0.5, fps * 1.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const silhouetteOut = interpolate(frame, [fps * 2.5, fps * 3.5], [1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <FilmGrain />
      <Vignette intensity={0.9} />

      {/* Same dark ambient as opening */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 60%, rgba(10,5,30,0.95) 0%, #000 70%)",
        }}
      />

      {/* Silhouette — creates visual loop back to opening */}
      <div
        style={{
          position: "absolute",
          bottom: 400,
          left: "50%",
          translate: "-50% 0px",
          opacity: silhouetteIn * silhouetteOut * 0.18,
        }}
      >
        <svg width="200" height="380" viewBox="0 0 200 380" fill="none">
          <circle cx="100" cy="48" r="44" fill="#4a3080" />
          <rect x="58" y="90" width="84" height="140" rx="12" fill="#4a3080" />
          <rect x="20" y="94" width="38" height="110" rx="10" fill="#4a3080" />
          <rect x="142" y="94" width="38" height="110" rx="10" fill="#4a3080" />
          <rect x="58" y="228" width="36" height="140" rx="10" fill="#4a3080" />
          <rect x="106" y="228" width="36" height="140" rx="10" fill="#4a3080" />
        </svg>
      </div>

      {/* Bottom gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 900,
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.75))",
          zIndex: 12,
        }}
      />

      <Watermark />

      {/* Line 1 */}
      <div
        style={{
          position: "absolute",
          bottom: 400,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: text1In * (1 - fadeToBlack),
        }}
      >
        <div style={{ ...TEXT_STYLE, fontSize: 60 }}>
          <span style={{ color: CYAN }}>if you&apos;re hiding</span>
        </div>
        <div style={{ ...TEXT_STYLE, fontSize: 60 }}>from a creature like that...</div>
      </div>

      {/* Line 2 */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: text2In * (1 - fadeToBlack),
        }}
      >
        <div style={TEXT_STYLE}>you were</div>
        <div style={TEXT_STYLE}>
          <span style={{ color: CYAN }}>never</span> truly hidden.
        </div>
      </div>

      {/* Loop hint */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 0,
          right: 0,
          textAlign: "center",
          zIndex: 15,
          opacity: interpolate(frame, [fps * 2, fps * 3], [0, 0.7], {
            extrapolateRight: "clamp",
          }) * (1 - fadeToBlack),
        }}
      >
        <div style={{
          color: "rgba(180,140,255,0.6)",
          fontSize: 32,
          fontWeight: 300,
          fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
          letterSpacing: 3,
          textTransform: "uppercase",
        }}>
          ↩ Watch from the beginning
        </div>
      </div>

      {/* Seamless fade to black overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000",
          opacity: fadeToBlack,
          zIndex: 25,
        }}
      />

      <SeriesBadge />
    </AbsoluteFill>
  );
};
