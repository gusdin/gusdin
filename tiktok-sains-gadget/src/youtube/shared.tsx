import { useCurrentFrame, useVideoConfig } from "remotion";

export const SeriesBadge = ({ title = "INFRARED SCIENCE" }: { title?: string }) => (
  <div
    style={{
      position: "absolute",
      top: 60,
      right: 60,
      background: "#000",
      padding: "12px 22px",
      zIndex: 30,
    }}
  >
    <div
      style={{
        color: "white",
        fontSize: 30,
        fontWeight: 700,
        fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
        letterSpacing: 1,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      {title}
    </div>
  </div>
);

export const Watermark = ({ username = "@SciVox" }: { username?: string }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const textW = 190;
  const pad = 40;
  const maxX = 1080 - textW - pad;
  const maxY = 1920 - 50 - pad;
  // DVD-bounce: different speeds so all 4 corners get visited
  const rawX = (time * (maxX / 17)) % (2 * maxX);
  const rawY = (time * (maxY / 11)) % (2 * maxY);
  const left = rawX > maxX ? 2 * maxX - rawX : rawX;
  const top = rawY > maxY ? 2 * maxY - rawY : rawY;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        zIndex: 11,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          color: "rgba(0,229,255,0.65)",
          fontSize: 32,
          fontWeight: 700,
          fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
          letterSpacing: 2,
          textShadow: "0 2px 8px rgba(0,0,0,0.6)",
          whiteSpace: "nowrap",
        }}
      >
        {username}
      </div>
    </div>
  );
};

export const LetterboxBars = ({ size = 110 }: { size?: number }) => (
  <>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: size, background: "#000", zIndex: 20 }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: size, background: "#000", zIndex: 20 }} />
  </>
);

export const Vignette = ({ intensity = 0.7 }: { intensity?: number }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,${intensity}) 100%)`,
      pointerEvents: "none",
      zIndex: 5,
    }}
  />
);

export const FilmGrain = () => {
  const frame = useCurrentFrame();
  const offset = ((frame * 73) % 100) / 100;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize: "200px 200px",
        backgroundPosition: `${offset * 100}px ${offset * 60}px`,
        pointerEvents: "none",
        zIndex: 6,
      }}
    />
  );
};

export const thermalColor = (heat: number, alpha = 1): string => {
  if (heat > 0.88) return `rgba(255,255,230,${alpha})`;
  if (heat > 0.75) return `rgba(255,220,80,${alpha})`;
  if (heat > 0.60) return `rgba(255,110,0,${alpha})`;
  if (heat > 0.45) return `rgba(200,0,0,${alpha})`;
  if (heat > 0.30) return `rgba(0,80,200,${alpha})`;
  if (heat > 0.15) return `rgba(0,0,160,${alpha})`;
  return `rgba(5,0,40,${alpha})`;
};

// Shared organic torso path (200×380 viewBox) — shoulders wide, waist narrow, hips flared
const TORSO_PATH = "M 36,112 C 32,130 34,210 48,268 L 60,276 L 140,276 L 152,268 C 166,210 168,130 164,112 C 148,108 128,106 100,106 C 72,106 52,108 36,112 Z";

export const ThermalBody = ({
  scanProgress = 1,
  glowColor,
  width = 220,
}: {
  scanProgress?: number;
  glowColor?: string;
  width?: number;
}) => {
  const h = width * 1.9;
  const glow = glowColor ?? `rgba(255,120,0,${scanProgress * 0.4})`;

  const getColor = (zone: number): string => {
    const p = Math.min(1, Math.max(0, scanProgress * 1.2 - zone * 0.4));
    if (p <= 0) return "rgba(10,5,30,0.9)";
    return thermalColor(0.25 + p * 0.65, 0.8 + p * 0.2);
  };

  return (
    <div
      style={{
        position: "relative",
        width,
        height: h,
        filter: `drop-shadow(0 0 ${scanProgress * 30}px ${glow})`,
      }}
    >
      <svg width={width} height={h} viewBox="0 0 200 380" fill="none" style={{ overflow: "visible" }}>
        <ellipse cx="100" cy="46" rx="42" ry="46" fill={getColor(0)} />
        <rect x="88" y="88" width="24" height="26" rx="8" fill={getColor(0.08)} />
        <path d={TORSO_PATH} fill={getColor(0.2)} />
        <ellipse cx="22" cy="192" rx="18" ry="68" fill={getColor(0.35)} transform="rotate(8, 22, 192)" />
        <ellipse cx="178" cy="192" rx="18" ry="68" fill={getColor(0.35)} transform="rotate(-8, 178, 192)" />
        <ellipse cx="78" cy="330" rx="22" ry="80" fill={getColor(0.55)} transform="rotate(-4, 78, 330)" />
        <ellipse cx="122" cy="330" rx="22" ry="80" fill={getColor(0.55)} transform="rotate(4, 122, 330)" />
      </svg>
    </div>
  );
};

// Flat-color organic silhouette — used in Opening and EndLoop scenes
export const HumanSilhouette = ({
  opacity = 0.18,
  color = "#4a3080",
  width = 200,
}: {
  opacity?: number;
  color?: string;
  width?: number;
}) => {
  const h = width * 1.9;
  return (
    <svg
      width={width}
      height={h}
      viewBox="0 0 200 380"
      fill={color}
      opacity={opacity}
      style={{ overflow: "visible" }}
    >
      <ellipse cx="100" cy="46" rx="42" ry="46" />
      <rect x="88" y="88" width="24" height="26" rx="8" />
      <path d={TORSO_PATH} />
      <ellipse cx="22" cy="192" rx="18" ry="68" transform="rotate(8, 22, 192)" />
      <ellipse cx="178" cy="192" rx="18" ry="68" transform="rotate(-8, 178, 192)" />
      <ellipse cx="78" cy="330" rx="22" ry="80" transform="rotate(-4, 78, 330)" />
      <ellipse cx="122" cy="330" rx="22" ry="80" transform="rotate(4, 122, 330)" />
    </svg>
  );
};

export const CinematicText = ({
  children,
  size = 56,
  weight = 700,
  color = "white",
  align = "center" as "center" | "left" | "right",
  letterSpacing = 1,
  style = {} as React.CSSProperties,
}: {
  children: React.ReactNode;
  size?: number;
  weight?: number;
  color?: string;
  align?: "center" | "left" | "right";
  letterSpacing?: number;
  style?: React.CSSProperties;
}) => (
  <div
    style={{
      color,
      fontSize: size,
      fontWeight: weight,
      fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
      textAlign: align,
      letterSpacing,
      lineHeight: 1.3,
      ...style,
    }}
  >
    {children}
  </div>
);
