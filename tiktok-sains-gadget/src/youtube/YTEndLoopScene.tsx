import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicText, FilmGrain, LetterboxBars, Vignette } from "./shared";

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

  // Silhouette re-appears (same as opening — creates seamless loop)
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

      {/* Same silhouette as opening — creates visual loop */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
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

      {/* Final cliffhanger text */}
      <Interactive.Div
        name="FinalText1"
        style={{
          position: "absolute",
          top: 300,
          left: 60,
          right: 60,
          opacity: text1In * (1 - fadeToBlack),
        }}
      >
        <CinematicText size={58} weight={300} color="rgba(220,200,255,0.8)" letterSpacing={1}>
          Jadi, kalau kamu bersembunyi dari makhluk seperti itu...
        </CinematicText>
      </Interactive.Div>

      <Interactive.Div
        name="FinalText2"
        style={{
          position: "absolute",
          top: 540,
          left: 60,
          right: 60,
          opacity: text2In * (1 - fadeToBlack),
        }}
      >
        <CinematicText
          size={80}
          weight={900}
          color="white"
          letterSpacing={2}
          style={{
            textTransform: "uppercase",
            textShadow: "0 0 40px rgba(180,100,255,0.4)",
            lineHeight: 1.15,
          }}
        >
          ...kamu tidak pernah benar-benar{" "}
          <span style={{ color: "#b46fff" }}>tersembunyi.</span>
        </CinematicText>
      </Interactive.Div>

      {/* Loop hint */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [fps * 2, fps * 3], [0, 0.6], {
            extrapolateRight: "clamp",
          }) * (1 - fadeToBlack),
        }}
      >
        <CinematicText size={34} weight={300} color="rgba(180,140,255,0.6)" letterSpacing={4}
          style={{ textTransform: "uppercase" }}>
          ↩ Tonton dari awal untuk lebih banyak fakta
        </CinematicText>
      </div>

      {/* Seamless fade to black overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000",
          opacity: fadeToBlack,
          zIndex: 15,
        }}
      />

      <LetterboxBars />
    </AbsoluteFill>
  );
};
