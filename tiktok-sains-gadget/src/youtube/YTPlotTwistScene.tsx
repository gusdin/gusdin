import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicText, FilmGrain, LetterboxBars, Vignette } from "./shared";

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
        <rect x="110" y="106" width="40" height="28" fill={`rgba(80,160,255,${progress * 0.7})`} />
        <rect x="72" y="130" width="116" height="166" rx="14" fill="url(#bioBody)" />
        <rect x="22" y="136" width="52" height="128" rx="12" fill={bodyColor} />
        <rect x="186" y="136" width="52" height="128" rx="12" fill={bodyColor} />
        <rect x="72" y="294" width="50" height="168" rx="12" fill={bodyColor} />
        <rect x="138" y="294" width="50" height="168" rx="12" fill={bodyColor} />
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
          bottom: 310,
          left: "50%",
          marginLeft: -130,
        }}
      >
        <BioluminescentBody progress={bodyGlow} />
      </div>

      {/* Plot twist text */}
      <Interactive.Div
        name="PlotTwistLabel"
        style={{
          position: "absolute",
          top: 230,
          left: 60,
          right: 60,
          opacity: text1In,
          translate: `0px ${interpolate(frame, [0, fps * 0.8], ["20px", "0px"], { extrapolateRight: "clamp" })}`,
        }}
      >
        <CinematicText size={52} weight={300} color="rgba(140,200,255,0.75)" letterSpacing={2}
          style={{ textTransform: "uppercase" }}>
          Dan yang lebih mengejutkan...
        </CinematicText>
      </Interactive.Div>

      <Interactive.Div
        name="PlotTwistMain"
        style={{
          position: "absolute",
          top: 360,
          left: 60,
          right: 60,
          opacity: text2In,
          scale: interpolate(frame, [fps * 1.5, fps * 2.5], ["0.95", "1"], { extrapolateRight: "clamp" }),
        }}
      >
        <CinematicText size={68} weight={900} color="white" style={{ lineHeight: 1.2 }}>
          Tubuhmu memancarkan{" "}
          <span style={{ color: "#60d0ff", textShadow: "0 0 30px rgba(80,200,255,0.7)" }}>
            cahaya nyata
          </span>
        </CinematicText>
        <CinematicText size={44} weight={300} color="rgba(140,200,255,0.75)" style={{ marginTop: 16 }}>
          bukan sekadar panas — tapi foton yang bisa difoto kamera khusus.
        </CinematicText>

        {/* Science label */}
        <div
          style={{
            marginTop: 30,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: "rgba(60,120,255,0.12)",
            border: "1px solid rgba(80,160,255,0.3)",
            borderRadius: 10,
            padding: "12px 24px",
            opacity: interpolate(frame, [fps * 2.5, fps * 3.5], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <span style={{ fontSize: 36 }}>💡</span>
          <CinematicText size={34} weight={400} color="rgba(140,200,255,0.85)">
            Fenomena ini disebut Bioluminescence
          </CinematicText>
        </div>
      </Interactive.Div>

      <LetterboxBars />
    </AbsoluteFill>
  );
};
