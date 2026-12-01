import { useCurrentFrame } from "remotion";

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

export const Watermark = ({ username = "@SainsGadget" }: { username?: string }) => (
  <div
    style={{
      position: "absolute",
      bottom: 640,
      left: 0,
      right: 0,
      textAlign: "center",
      zIndex: 11,
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        color: "#00e5ff",
        fontSize: 34,
        fontWeight: 700,
        fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
        letterSpacing: 2,
        textShadow: "0 2px 8px rgba(0,0,0,0.6)",
      }}
    >
      {username}
    </div>
  </div>
);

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
  const headR = width * 0.22;
  const glow = glowColor ?? `rgba(255,120,0,${scanProgress * 0.4})`;

  const bodyGrad = (y: number) => {
    const p = Math.min(1, scanProgress * 1.3 - y * 0.5);
    if (p <= 0) return "rgba(10,5,30,0.95)";
    return `radial-gradient(ellipse at 50% 40%, ${thermalColor(0.9, p)} 0%, ${thermalColor(0.72, p)} 35%, ${thermalColor(0.48, p)} 65%, ${thermalColor(0.2, p * 0.6)} 100%)`;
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
      {/* Head */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          marginLeft: -headR,
          width: headR * 2,
          height: headR * 2,
          borderRadius: "50%",
          background: bodyGrad(0),
        }}
      />
      {/* Neck */}
      <div
        style={{
          position: "absolute",
          top: headR * 1.85,
          left: "50%",
          marginLeft: -width * 0.09,
          width: width * 0.18,
          height: headR * 0.6,
          background: bodyGrad(0.1),
        }}
      />
      {/* Torso */}
      <div
        style={{
          position: "absolute",
          top: headR * 2.4,
          left: "50%",
          marginLeft: -width * 0.24,
          width: width * 0.48,
          height: h * 0.33,
          borderRadius: 12,
          background: bodyGrad(0.2),
        }}
      />
      {/* Left arm */}
      <div
        style={{
          position: "absolute",
          top: headR * 2.5,
          left: "50%",
          marginLeft: -width * 0.46,
          width: width * 0.14,
          height: h * 0.28,
          borderRadius: 8,
          background: bodyGrad(0.35),
          rotate: "8deg",
        }}
      />
      {/* Right arm */}
      <div
        style={{
          position: "absolute",
          top: headR * 2.5,
          left: "50%",
          marginLeft: width * 0.3,
          width: width * 0.14,
          height: h * 0.28,
          borderRadius: 8,
          background: bodyGrad(0.35),
          rotate: "-8deg",
        }}
      />
      {/* Left leg */}
      <div
        style={{
          position: "absolute",
          top: headR * 2.4 + h * 0.33 + 6,
          left: "50%",
          marginLeft: -width * 0.24,
          width: width * 0.2,
          height: h * 0.32,
          borderRadius: 8,
          background: bodyGrad(0.55),
        }}
      />
      {/* Right leg */}
      <div
        style={{
          position: "absolute",
          top: headR * 2.4 + h * 0.33 + 6,
          left: "50%",
          marginLeft: width * 0.02,
          width: width * 0.2,
          height: h * 0.32,
          borderRadius: 8,
          background: bodyGrad(0.55),
        }}
      />
    </div>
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
