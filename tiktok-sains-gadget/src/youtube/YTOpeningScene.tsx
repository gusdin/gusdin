import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicText, FilmGrain, LetterboxBars, Vignette } from "./shared";

export const YTOpeningScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const silhouetteIn = interpolate(frame, [0, fps * 1.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const textIn = interpolate(frame, [fps * 1.2, fps * 2.2], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const breathe = Math.sin((frame / fps) * Math.PI) * 0.012 + 1;

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <FilmGrain />
      <Vignette intensity={0.85} />

      {/* Subtle ambient fog */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 60%, rgba(10,5,30,0.95) 0%, #000 70%)",
        }}
      />

      {/* Human silhouette — barely visible */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: "50%",
          translate: "-50% 0px",
          opacity: silhouetteIn * 0.18,
          scale: String(breathe),
        }}
      >
        <svg width="200" height="380" viewBox="0 0 200 380" fill="none">
          {/* Head */}
          <circle cx="100" cy="48" r="44" fill="#4a3080" />
          {/* Body */}
          <rect x="58" y="90" width="84" height="140" rx="12" fill="#4a3080" />
          {/* Arms */}
          <rect x="20" y="94" width="38" height="110" rx="10" fill="#4a3080" />
          <rect x="142" y="94" width="38" height="110" rx="10" fill="#4a3080" />
          {/* Legs */}
          <rect x="58" y="228" width="36" height="140" rx="10" fill="#4a3080" />
          <rect x="106" y="228" width="36" height="140" rx="10" fill="#4a3080" />
        </svg>
      </div>

      {/* Crouching indicator — small particles */}
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 480 + ((i * 97) % 120) - 60,
            top: 1300 + ((i * 73) % 80) - 40,
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: "rgba(100,70,180,0.4)",
            opacity: silhouetteIn * ((i % 3) * 0.2 + 0.2),
          }}
        />
      ))}

      {/* Text block */}
      <Interactive.Div
        name="HookText"
        style={{
          position: "absolute",
          top: 300,
          left: 60,
          right: 60,
          opacity: textIn,
          translate: `0px ${interpolate(frame, [fps * 1.2, fps * 2.2], ["30px", "0px"], { extrapolateRight: "clamp" })}`,
        }}
      >
        <CinematicText
          size={62}
          weight={300}
          color="rgba(220,210,255,0.9)"
          letterSpacing={2}
          style={{ textTransform: "uppercase" }}
        >
          Kamu pikir
        </CinematicText>
        <CinematicText
          size={72}
          weight={900}
          color="white"
          letterSpacing={1}
          style={{ marginTop: 8 }}
        >
          bersembunyi dalam kegelapan...
        </CinematicText>
        <CinematicText
          size={52}
          weight={300}
          color="rgba(180,160,255,0.7)"
          letterSpacing={3}
          style={{ marginTop: 20, textTransform: "uppercase" }}
        >
          membuatmu tidak terlihat?
        </CinematicText>
      </Interactive.Div>

      <LetterboxBars />
    </AbsoluteFill>
  );
};
