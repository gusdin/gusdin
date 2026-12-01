import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicText, FilmGrain, LetterboxBars, ThermalBody, Vignette } from "./shared";

export const YTThermalSplitScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const splitIn = interpolate(frame, [0, fps * 0.8], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const dividerX = interpolate(frame, [0, fps * 0.8], [540, 540], { extrapolateRight: "clamp" });

  const labelIn = interpolate(frame, [fps * 0.5, fps * 1.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const textIn = interpolate(frame, [fps * 1.5, fps * 2.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const scanGlitch = interpolate(
    Math.sin((frame / fps) * 8),
    [-1, 1],
    [0, 2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <FilmGrain />

      {/* LEFT SIDE — normal vision (dark, almost nothing) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: dividerX,
          bottom: 0,
          background: "linear-gradient(180deg, #04020a 0%, #080414 100%)",
          overflow: "hidden",
          opacity: splitIn,
        }}
      >
        {/* Barely visible silhouette */}
        <div
          style={{
            position: "absolute",
            bottom: 220,
            left: "50%",
            translate: "-50% 0px",
            opacity: 0.08,
          }}
        >
          <svg width="180" height="340" viewBox="0 0 200 380" fill="none">
            <circle cx="100" cy="48" r="44" fill="#6050a0" />
            <rect x="58" y="90" width="84" height="140" rx="12" fill="#6050a0" />
            <rect x="20" y="94" width="38" height="110" rx="10" fill="#6050a0" />
            <rect x="142" y="94" width="38" height="110" rx="10" fill="#6050a0" />
            <rect x="58" y="228" width="36" height="140" rx="10" fill="#6050a0" />
            <rect x="106" y="228" width="36" height="140" rx="10" fill="#6050a0" />
          </svg>
        </div>

        {/* Left label */}
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: labelIn,
          }}
        >
          <div style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 8,
            padding: "10px 24px",
          }}>
            <CinematicText size={30} weight={400} color="rgba(200,180,255,0.7)" letterSpacing={3}
              style={{ textTransform: "uppercase" }}>
              👁 Mata Manusia
            </CinematicText>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE — thermal view */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: dividerX,
          right: 0,
          bottom: 0,
          background: "linear-gradient(180deg, #060010 0%, #0a0520 100%)",
          overflow: "hidden",
          opacity: splitIn,
        }}
      >
        {/* Thermal body */}
        <div
          style={{
            position: "absolute",
            bottom: 220,
            left: "50%",
            translate: `-${scanGlitch}px 0px`,
            marginLeft: -110,
          }}
        >
          <ThermalBody scanProgress={1} width={220} />
        </div>

        {/* Scan line glitch */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 800 + Math.sin((frame / fps) * 2) * 100,
            height: 1,
            background: "rgba(0,230,180,0.3)",
            opacity: 0.5,
          }}
        />

        {/* Right label */}
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: labelIn,
          }}
        >
          <div style={{
            background: "rgba(255,100,0,0.12)",
            border: "1px solid rgba(255,100,0,0.3)",
            borderRadius: 8,
            padding: "10px 24px",
          }}>
            <CinematicText size={30} weight={400} color="rgba(255,160,60,0.9)" letterSpacing={3}
              style={{ textTransform: "uppercase" }}>
              📷 Kamera Termal
            </CinematicText>
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: dividerX,
          width: 2,
          background: "linear-gradient(180deg, transparent, rgba(0,230,180,0.8), transparent)",
          boxShadow: "0 0 12px rgba(0,230,180,0.5)",
          zIndex: 9,
          opacity: splitIn,
        }}
      />

      {/* Bottom text */}
      <Interactive.Div
        name="CompareText"
        style={{
          position: "absolute",
          bottom: 180,
          left: 60,
          right: 60,
          opacity: textIn,
          zIndex: 10,
        }}
      >
        <div style={{
          background: "rgba(0,0,0,0.7)",
          borderTop: "2px solid rgba(0,230,180,0.5)",
          padding: "24px 0 10px",
          textAlign: "center",
        }}>
          <CinematicText size={50} weight={900} color="white">
            Mata manusia tidak bisa melihatnya.
          </CinematicText>
          <CinematicText size={44} weight={300} color="rgba(0,230,180,0.85)" letterSpacing={1}
            style={{ marginTop: 10 }}>
            Tapi kamera termal? Langsung terdeteksi.
          </CinematicText>
        </div>
      </Interactive.Div>

      <Vignette intensity={0.8} />
      <LetterboxBars />
    </AbsoluteFill>
  );
};
