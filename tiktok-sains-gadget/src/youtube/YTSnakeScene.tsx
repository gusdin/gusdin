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
        <radialGradient id="snakeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,0,0,0)" />
          <stop offset="70%" stopColor="rgba(0,0,0,0.1)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.98)" />
        </radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#snakeGlow)" />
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
          <radialGradient id="headHeat2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,180,0.95)" />
            <stop offset="40%" stopColor="rgba(255,160,20,0.9)" />
            <stop offset="80%" stopColor="rgba(220,40,0,0.7)" />
            <stop offset="100%" stopColor="rgba(80,0,80,0.4)" />
          </radialGradient>
          <radialGradient id="bodyHeat2" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(255,220,80,0.95)" />
            <stop offset="35%" stopColor="rgba(255,100,0,0.9)" />
            <stop offset="70%" stopColor="rgba(180,0,0,0.75)" />
            <stop offset="100%" stopColor="rgba(50,0,80,0.5)" />
          </radialGradient>
          <radialGradient id="limbHeat2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(200,60,0,0.85)" />
            <stop offset="60%" stopColor="rgba(100,0,80,0.7)" />
            <stop offset="100%" stopColor="rgba(30,0,60,0.4)" />
          </radialGradient>
        </defs>
        <ellipse cx="130" cy="58" rx="52" ry="54" fill="url(#headHeat2)" />
        <rect x="118" y="108" width="24" height="30" rx="10" fill="rgba(220,100,0,0.8)" />
        <path d="M 46,138 C 42,160 42,250 60,296 L 76,308 L 184,308 L 200,296 C 218,250 218,160 214,138 C 194,132 164,128 130,128 C 96,128 66,132 46,138 Z" fill="url(#bodyHeat2)" />
        <ellipse cx="28" cy="230" rx="22" ry="85" fill="url(#limbHeat2)" transform="rotate(10, 28, 230)" />
        <ellipse cx="232" cy="230" rx="22" ry="85" fill="url(#limbHeat2)" transform="rotate(-10, 232, 230)" />
        <ellipse cx="98" cy="405" rx="27" ry="90" fill="url(#limbHeat2)" transform="rotate(-5, 98, 405)" />
        <ellipse cx="162" cy="405" rx="27" ry="90" fill="url(#limbHeat2)" transform="rotate(5, 162, 405)" />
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
          bottom: 480,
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
        zIndex: 10,
      }}>
        <div style={{
          color: "rgba(80,200,100,0.8)",
          fontSize: 28,
          fontWeight: 400,
          fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
          letterSpacing: 4,
          textTransform: "uppercase",
        }}>
          🐍 Pit Organ View
        </div>
      </div>

      {/* Bottom gradient */}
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

      <Vignette intensity={0.6} />
      <Watermark />

      {/* Phase 1 text */}
      <div
        style={{
          position: "absolute",
          bottom: 320,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: text1In,
        }}
      >
        <div style={TEXT_STYLE}>
          <span style={{ color: CYAN }}>SNAKES</span> detect
        </div>
        <div style={TEXT_STYLE}>your body heat</div>
      </div>

      {/* Phase 2 text */}
      <div
        style={{
          position: "absolute",
          bottom: 160,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: text2In,
        }}
      >
        <div style={{ ...TEXT_STYLE, fontSize: 54 }}>
          <span style={{ color: CYAN }}>pit organs</span> = natural
        </div>
        <div style={{ ...TEXT_STYLE, fontSize: 54 }}>infrared sensor</div>
      </div>

      <SeriesBadge />
    </AbsoluteFill>
  );
};
