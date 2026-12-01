import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FilmGrain, SeriesBadge, Vignette, Watermark } from "./shared";

const TEXT_STYLE = {
  fontSize: 74,
  fontWeight: 900,
  fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
  color: "white" as const,
  textTransform: "uppercase" as const,
  WebkitTextStroke: "2px #000",
  lineHeight: 1.1,
  textAlign: "center" as const,
};

const CYAN = "#00e5ff";

export const YTOpeningScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const silhouetteIn = interpolate(frame, [0, fps * 1.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const textIn = interpolate(frame, [fps * 0.8, fps * 1.6], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const textSlide = interpolate(frame, [fps * 0.8, fps * 1.6], [30, 0], {
    extrapolateRight: "clamp",
  });

  const breathe = Math.sin((frame / fps) * Math.PI) * 0.012 + 1;

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <FilmGrain />
      <Vignette intensity={0.85} />

      {/* Ambient fog */}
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
          bottom: 400,
          left: "50%",
          translate: "-50% 0px",
          opacity: silhouetteIn * 0.18,
          scale: String(breathe),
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

      {/* Bottom text gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 800,
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.65))",
          zIndex: 12,
        }}
      />

      {/* Watermark */}
      <Watermark />

      {/* Main text — bottom area */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: textIn,
          transform: `translateY(${textSlide}px)`,
        }}
      >
        <div style={TEXT_STYLE}>
          <span style={{ color: CYAN }}>YOU THINK</span> hiding in
        </div>
        <div style={TEXT_STYLE}>darkness makes you</div>
        <div style={TEXT_STYLE}>invisible?</div>
      </div>

      <SeriesBadge />
    </AbsoluteFill>
  );
};
