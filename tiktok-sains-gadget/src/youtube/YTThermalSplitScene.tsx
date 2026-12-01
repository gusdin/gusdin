import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FilmGrain, SeriesBadge, ThermalBody, Vignette, Watermark } from "./shared";

const TEXT_STYLE = {
  fontSize: 68,
  fontWeight: 900,
  fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
  color: "white" as const,
  textTransform: "uppercase" as const,
  WebkitTextStroke: "2px #000",
  lineHeight: 1.1,
  textAlign: "center" as const,
};

const CYAN = "#00e5ff";

export const YTThermalSplitScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const splitIn = interpolate(frame, [0, fps * 0.8], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const dividerX = 540;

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

  const LABEL_STYLE = {
    color: "white" as const,
    fontSize: 30,
    fontWeight: 700 as const,
    fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
    letterSpacing: 2,
    textTransform: "uppercase" as const,
    WebkitTextStroke: "1px #000",
  };

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <FilmGrain />

      {/* LEFT SIDE — normal vision */}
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
            bottom: 350,
            left: "50%",
            translate: "-50% 0px",
            opacity: 0.08,
          }}
        >
          <svg width="180" height="340" viewBox="0 0 200 380" fill="none">
            <ellipse cx="100" cy="46" rx="42" ry="46" fill="#6050a0" />
            <rect x="88" y="88" width="24" height="26" rx="8" fill="#6050a0" />
            <path d="M 36,112 C 32,130 34,210 48,268 L 60,276 L 140,276 L 152,268 C 166,210 168,130 164,112 C 148,108 128,106 100,106 C 72,106 52,108 36,112 Z" fill="#6050a0" />
            <ellipse cx="22" cy="192" rx="18" ry="68" fill="#6050a0" transform="rotate(8, 22, 192)" />
            <ellipse cx="178" cy="192" rx="18" ry="68" fill="#6050a0" transform="rotate(-8, 178, 192)" />
            <ellipse cx="78" cy="330" rx="22" ry="80" fill="#6050a0" transform="rotate(-4, 78, 330)" />
            <ellipse cx="122" cy="330" rx="22" ry="80" fill="#6050a0" transform="rotate(4, 122, 330)" />
          </svg>
        </div>

        {/* Left label */}
        <div
          style={{
            position: "absolute",
            top: 180,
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
            <div style={LABEL_STYLE}>👁 Human Eye</div>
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
            bottom: 350,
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
            top: 180,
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
            <div style={{ ...LABEL_STYLE, color: "rgba(255,160,60,0.9)" }}>📷 Thermal Camera</div>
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

      {/* Bottom gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 800,
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.7))",
          zIndex: 12,
        }}
      />

      <Vignette intensity={0.8} />
      <Watermark />

      {/* Bottom text */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: textIn,
        }}
      >
        <div style={TEXT_STYLE}>
          <span style={{ color: CYAN }}>HUMAN EYE?</span>
        </div>
        <div style={TEXT_STYLE}>sees nothing.</div>
        <div style={{ ...TEXT_STYLE, marginTop: 8 }}>
          <span style={{ color: CYAN }}>THERMAL CAMERA?</span>
        </div>
        <div style={TEXT_STYLE}>detected instantly.</div>
      </div>

      <SeriesBadge />
    </AbsoluteFill>
  );
};
