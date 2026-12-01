import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CinematicText, FilmGrain, LetterboxBars, ThermalBody, Vignette } from "./shared";

const HeatParticle = ({ x, y, speed, size, delay, fps }: {
  x: number; y: number; speed: number; size: number; delay: number; fps: number;
}) => {
  const frame = useCurrentFrame();
  const active = frame > delay;
  const t = active ? (frame - delay) / fps : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x + Math.sin(t * 3 + x) * 12,
        top: y - t * speed * fps * 0.4,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(255,180,0,0.8), transparent)`,
        opacity: active ? interpolate(t, [0, 0.3, 1.5, 2], [0, 0.7, 0.4, 0], { extrapolateRight: "clamp" }) : 0,
        filter: "blur(2px)",
      }}
    />
  );
};

const heatParticles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: 390 + ((i * 73) % 300) - 150,
  y: 1100 + ((i * 61) % 200),
  speed: 0.3 + (i % 4) * 0.15,
  size: 6 + (i % 4) * 4,
  delay: (i % 8) * 8,
}));

export const YTInfraredScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const scanProgress = interpolate(frame, [fps * 0.5, fps * 4], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const text1In = interpolate(frame, [fps * 1, fps * 2], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const text2In = interpolate(frame, [fps * 3.5, fps * 4.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const scanLineY = interpolate(frame, [fps * 0.5, fps * 4], [200, 1700], {
    extrapolateRight: "clamp",
  });

  const bgGlow = interpolate(frame, [0, fps * 3], [0, 0.15], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "#05030f", overflow: "hidden" }}>
      <FilmGrain />

      {/* Thermal background tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 55%, rgba(80,20,0,${bgGlow}) 0%, #05030f 70%)`,
        }}
      />

      <Vignette intensity={0.9} />

      {/* Heat shimmer particles */}
      {heatParticles.map((p) => (
        <HeatParticle key={p.id} {...p} fps={fps} />
      ))}

      {/* Thermal body */}
      <div
        style={{
          position: "absolute",
          bottom: 320,
          left: "50%",
          translate: "-50% 0px",
        }}
      >
        <ThermalBody scanProgress={scanProgress} width={260} />
      </div>

      {/* Scan line */}
      {scanProgress < 0.98 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: scanLineY,
            height: 3,
            background: "linear-gradient(90deg, transparent, rgba(0,255,200,0.9), transparent)",
            boxShadow: "0 0 20px rgba(0,255,200,0.6)",
            zIndex: 8,
          }}
        />
      )}

      {/* IR label */}
      <div
        style={{
          position: "absolute",
          bottom: 320 + 420 + 20,
          left: "50%",
          translate: "-50% 0px",
          opacity: interpolate(frame, [fps * 1.5, fps * 2.5], [0, 1], { extrapolateRight: "clamp" }),
          background: "rgba(255,100,0,0.15)",
          border: "1px solid rgba(255,100,0,0.4)",
          borderRadius: 8,
          padding: "8px 24px",
          whiteSpace: "nowrap",
        }}
      >
        <CinematicText size={30} color="rgba(255,160,60,0.9)" weight={400} letterSpacing={4}
          style={{ textTransform: "uppercase" }}>
          Infrared · 36.6°C
        </CinematicText>
      </div>

      {/* Text */}
      <Interactive.Div
        name="Text1"
        style={{
          position: "absolute",
          top: 230,
          left: 60,
          right: 60,
          opacity: text1In,
          translate: `0px ${interpolate(frame, [fps * 1, fps * 2], ["24px", "0px"], { extrapolateRight: "clamp" })}`,
        }}
      >
        <CinematicText size={58} weight={900} color="white">
          Tubuhmu terus memancarkan
        </CinematicText>
        <CinematicText size={68} weight={900} color="#ff7a00"
          style={{ textShadow: "0 0 40px rgba(255,120,0,0.6)", marginTop: 4 }}>
          radiasi inframerah
        </CinematicText>
      </Interactive.Div>

      <Interactive.Div
        name="Text2"
        style={{
          position: "absolute",
          top: 460,
          left: 60,
          right: 60,
          opacity: text2In,
        }}
      >
        <CinematicText size={44} weight={300} color="rgba(220,200,255,0.75)" letterSpacing={1}>
          bahkan saat tidak ada cahaya.
        </CinematicText>
      </Interactive.Div>

      <LetterboxBars />
    </AbsoluteFill>
  );
};
