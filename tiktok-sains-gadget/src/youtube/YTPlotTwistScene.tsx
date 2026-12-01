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

const BioPhoton = ({ x, y, delay, fps }: { x: number; y: number; delay: number; fps: number }) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, (frame - delay) / fps);
  const loop = t % 2;
  return (
    <div
      style={{
        position: "absolute",
        left: x + Math.sin(t * 4 + x * 0.05) * 18,
        top: y - loop * 180,
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(100,220,255,1), rgba(60,120,255,0.4), transparent)",
        opacity: frame > delay ? interpolate(loop, [0, 0.2, 1.4, 2], [0, 0.9, 0.5, 0], { extrapolateRight: "clamp" }) : 0,
        filter: "blur(1px)",
      }}
    />
  );
};

const bioPhotons = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: 300 + (i * 83) % 480,
  y: 950 + (i * 61) % 400,
  delay: (i % 10) * 7,
}));

const BioluminescentBody = ({ progress }: { progress: number }) => {
  const glow = `drop-shadow(0 0 ${progress * 60}px rgba(60,180,255,0.6)) drop-shadow(0 0 ${progress * 25}px rgba(100,100,255,0.4))`;
  const bodyColor = `rgba(${Math.round(60 + progress * 40)},${Math.round(100 + progress * 120)},${Math.round(180 + progress * 75)},${0.3 + progress * 0.5})`;

  return (
    <div style={{ filter: glow, opacity: progress }}>
      <svg width="260" height="480" viewBox="0 0 260 480" fill="none">
        <defs>
          <radialGradient id="bioHead" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={`rgba(140,210,255,${progress * 0.9})`} />
            <stop offset="50%" stopColor={`rgba(80,150,255,${progress * 0.7})`} />
            <stop offset="100%" stopColor={`rgba(40,80,200,${progress * 0.4})`} />
          </radialGradient>
          <radialGradient id="bioBody" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={`rgba(100,180,255,${progress * 0.85})`} />
            <stop offset="45%" stopColor={`rgba(60,120,220,${progress * 0.7})`} />
            <stop offset="100%" stopColor={`rgba(30,60,160,${progress * 0.4})`} />
          </radialGradient>
        </defs>
        <ellipse cx="130" cy="58" rx="52" ry="54" fill="url(#bioHead)" />
        <rect x="118" y="108" width="24" height="30" rx="10" fill={`rgba(80,160,255,${progress * 0.7})`} />
        <path d="M 46,138 C 42,160 42,250 60,296 L 76,308 L 184,308 L 200,296 C 218,250 218,160 214,138 C 194,132 164,128 130,128 C 96,128 66,132 46,138 Z" fill="url(#bioBody)" />
        <ellipse cx="28" cy="230" rx="22" ry="85" fill={bodyColor} transform="rotate(10, 28, 230)" />
        <ellipse cx="232" cy="230" rx="22" ry="85" fill={bodyColor} transform="rotate(-10, 232, 230)" />
        <ellipse cx="98" cy="405" rx="27" ry="90" fill={bodyColor} transform="rotate(-5, 98, 405)" />
        <ellipse cx="162" cy="405" rx="27" ry="90" fill={bodyColor} transform="rotate(5, 162, 405)" />
      </svg>
    </div>
  );
};

export const YTPlotTwistScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const bodyGlow = interpolate(frame, [fps * 1, fps * 3.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const text1In = interpolate(frame, [0, fps * 0.8], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const text2In = interpolate(frame, [fps * 1.5, fps * 2.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const bgBlue = interpolate(frame, [fps, fps * 3.5], [0, 0.2], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <FilmGrain />

      {/* Blue-shifting background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 55%, rgba(20,40,${Math.round(100 + bgBlue * 155)},${bgBlue}) 0%, #000 70%)`,
        }}
      />

      <Vignette intensity={0.88} />

      {/* Bio photons floating up */}
      {bioPhotons.map((p) => (
        <BioPhoton key={p.id} {...p} fps={fps} />
      ))}

      {/* Bioluminescent body */}
      <div
        style={{
          position: "absolute",
          bottom: 480,
          left: "50%",
          marginLeft: -130,
        }}
      >
        <BioluminescentBody progress={bodyGlow} />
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

      <Watermark />

      {/* Phase 1 text — intro */}
      <div
        style={{
          position: "absolute",
          bottom: 500,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: text1In,
        }}
      >
        <div style={{ ...TEXT_STYLE, fontSize: 56 }}>and something even</div>
        <div style={{ ...TEXT_STYLE, fontSize: 56 }}>more shocking...</div>
      </div>

      {/* Phase 2 text — reveal */}
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 60,
          right: 60,
          zIndex: 15,
          opacity: text2In,
        }}
      >
        <div style={TEXT_STYLE}>
          <span style={{ color: CYAN }}>YOUR BODY</span>
        </div>
        <div style={TEXT_STYLE}>emits real light</div>
        <div style={{
          marginTop: 16,
          fontSize: 42,
          fontWeight: 400,
          fontFamily: "'Helvetica Neue', 'Segoe UI', Arial, sans-serif",
          color: "rgba(140,200,255,0.9)",
          textAlign: "center",
          letterSpacing: 1,
          opacity: interpolate(frame, [fps * 2.5, fps * 3.5], [0, 1], { extrapolateRight: "clamp" }),
        }}>
          💡 This is called Bioluminescence
        </div>
      </div>

      <SeriesBadge />
    </AbsoluteFill>
  );
};
