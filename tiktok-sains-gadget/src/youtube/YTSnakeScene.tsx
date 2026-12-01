import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicText, FilmGrain, LetterboxBars, Vignette } from "./shared";

const SnakeVisionEdge = ({ frame, fps }: { frame: number; fps: number }) => {
  const points = Array.from({ length: 32 }, (_, i) => {
    const angle = (i / 32) * Math.PI * 2;
    const wobble = Math.sin(frame / fps * 3 + i * 0.8) * 30 + Math.cos(frame / fps * 2 + i * 1.2) * 20;
    const r = 480 + wobble;
    const cx = 540, cy = 960;
    return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r * 1.4}`;
  });

  return (
    <svg style={{ position: "absolute", inset: 0 }} width="1080" height="1920" viewBox="0 0 1080 1920">
      <defs>
        <mask id="snakeMask">
          <rect width="1080" height="1920" fill="white" />
          <ellipse cx="540" cy="960" rx="430" ry="600" fill="black" />
        </mask>
        <radialGradient id="snakeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,0,0,0)" />
          <stop offset="70%" stopColor="rgba(0,0,0,0.1)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.98)" />
        </radialGradient>
      </defs>
      {/* Dark organic edge */}
      <rect width="1080" height="1920" fill="url(#snakeGlow)" />
      {/* Organic border */}
      <polygon
        points={points.join(" ")}
        fill="none"
        stroke="rgba(60,180,80,0.15)"
        strokeWidth="4"
      />
    </svg>
  );
};

const HeatSignatureBody = ({ pulse }: { pulse: number }) => {
  const glow = `drop-shadow(0 0 ${20 + pulse * 15}px rgba(255,100,0,0.8))`;
  return (
    <div style={{ position: "relative", filter: glow }}>
      <svg width="260" height="480" viewBox="0 0 260 480" fill="none">
        <defs>
          <radialGradient id="headHeat" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,180,0.95)" />
            <stop offset="40%" stopColor="rgba(255,160,20,0.9)" />
            <stop offset="80%" stopColor="rgba(220,40,0,0.7)" />
            <stop offset="100%" stopColor="rgba(80,0,80,0.4)" />
          </radialGradient>
          <radialGradient id="bodyHeat" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(255,220,80,0.95)" />
            <stop offset="35%" stopColor="rgba(255,100,0,0.9)" />
            <stop offset="70%" stopColor="rgba(180,0,0,0.75)" />
            <stop offset="100%" stopColor="rgba(50,0,80,0.5)" />
          </radialGradient>
          <radialGradient id="limbHeat" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(200,60,0,0.85)" />
            <stop offset="60%" stopColor="rgba(100,0,80,0.7)" />
            <stop offset="100%" stopColor="rgba(30,0,60,0.4)" />
          </radialGradient>
        </defs>
        {/* Head */}
        <ellipse cx="130" cy="58" rx="52" ry="54" fill="url(#headHeat)" />
        {/* Neck */}
        <rect x="110" y="106" width="40" height="28" fill="rgba(220,100,0,0.8)" />
        {/* Body */}
        <rect x="72" y="130" width="116" height="166" rx="14" fill="url(#bodyHeat)" />
        {/* Arms */}
        <rect x="22" y="136" width="52" height="128" rx="12" fill="url(#limbHeat)" />
        <rect x="186" y="136" width="52" height="128" rx="12" fill="url(#limbHeat)" />
        {/* Legs */}
        <rect x="72" y="294" width="50" height="168" rx="12" fill="url(#limbHeat)" />
        <rect x="138" y="294" width="50" height="168" rx="12" fill="url(#limbHeat)" />
      </svg>
    </div>
  );
};

export const YTSnakeScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const pulse = Math.sin((frame / fps) * 2.5) * 0.5 + 0.5;

  const bodyIn = interpolate(frame, [0, fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const text1In = interpolate(frame, [fps * 0.5, fps * 1.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const text2In = interpolate(frame, [fps * 2.5, fps * 3.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Snake organ indicator dots around edges
  const organDots = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i / 12) * Math.PI * 2,
    r: 420 + Math.sin(frame / fps * 2 + i) * 20,
  }));

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <FilmGrain />

      {/* Green-tinted snake vision bg */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at 50% 50%, rgba(0,30,10,0.9) 0%, #000 70%)",
      }} />

      {/* Snake organ indicator ring */}
      <svg style={{ position: "absolute", inset: 0 }} width="1080" height="1920">
        {organDots.map((d) => (
          <circle
            key={d.id}
            cx={540 + Math.cos(d.angle) * d.r}
            cy={960 + Math.sin(d.angle) * d.r * 1.3}
            r={4 + pulse * 3}
            fill={`rgba(80,200,100,${0.2 + pulse * 0.3})`}
          />
        ))}
        {/* Detection arc lines */}
        <ellipse
          cx="540" cy="960" rx="380" ry="520"
          fill="none"
          stroke={`rgba(60,160,80,${0.08 + pulse * 0.05})`}
          strokeWidth="2"
          strokeDasharray="20 15"
        />
        <ellipse
          cx="540" cy="960" rx="300" ry="420"
          fill="none"
          stroke={`rgba(60,160,80,${0.05 + pulse * 0.04})`}
          strokeWidth="1"
          strokeDasharray="10 20"
        />
      </svg>

      {/* Heat signature body */}
      <div
        style={{
          position: "absolute",
          bottom: 310,
          left: "50%",
          marginLeft: -130,
          opacity: bodyIn,
        }}
      >
        <HeatSignatureBody pulse={pulse} />
      </div>

      {/* Snake organic edge vignette */}
      <SnakeVisionEdge frame={frame} fps={fps} />

      {/* POV label */}
      <div style={{
        position: "absolute",
        top: 160,
        left: 60,
        opacity: bodyIn * 0.7,
        background: "rgba(0,0,0,0.5)",
        border: "1px solid rgba(60,160,80,0.3)",
        borderRadius: 8,
        padding: "8px 20px",
      }}>
        <CinematicText size={28} weight={400} color="rgba(80,200,100,0.8)" letterSpacing={4}
          style={{ textTransform: "uppercase" }}>
          🐍 Sudut Pandang Pit Organ
        </CinematicText>
      </div>

      {/* Text */}
      <Interactive.Div
        name="SnakeText1"
        style={{
          position: "absolute",
          top: 260,
          left: 60,
          right: 60,
          opacity: text1In,
        }}
      >
        <CinematicText size={58} weight={900} color="white" style={{ lineHeight: 1.25 }}>
          Yang lebih menarik...
        </CinematicText>
        <CinematicText size={52} weight={300} color="rgba(180,255,180,0.8)" style={{ marginTop: 12 }}>
          ular bisa mendeteksi panas tubuhmu
        </CinematicText>
      </Interactive.Div>

      <Interactive.Div
        name="SnakeText2"
        style={{
          position: "absolute",
          bottom: 180,
          left: 60,
          right: 60,
          opacity: text2In,
        }}
      >
        <div style={{
          background: "rgba(0,0,0,0.6)",
          borderLeft: "3px solid rgba(80,200,100,0.6)",
          padding: "16px 24px",
        }}>
          <CinematicText size={40} weight={400} color="rgba(140,255,140,0.9)" letterSpacing={1}>
            Organ "pit" di hidung ular viper bekerja seperti sensor inframerah alami.
          </CinematicText>
        </div>
      </Interactive.Div>

      <Vignette intensity={0.6} />
      <LetterboxBars />
    </AbsoluteFill>
  );
};
