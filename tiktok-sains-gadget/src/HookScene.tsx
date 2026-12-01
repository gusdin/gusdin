import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const ClockHand = ({ angle, length, width, color }: { angle: number; length: number; width: number; color: string }) => (
  <div
    style={{
      position: "absolute",
      bottom: "50%",
      left: "50%",
      width,
      height: length,
      background: color,
      borderRadius: width,
      transformOrigin: "bottom center",
      rotate: `${angle}deg`,
      marginLeft: -width / 2,
    }}
  />
);

const Particle = ({ x, y, size, opacity }: { x: number; y: number; size: number; opacity: number }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: size,
      height: size,
      borderRadius: "50%",
      background: "rgba(180, 140, 255, 0.8)",
      opacity,
    }}
  />
);

const particles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: (i * 137.5) % 1000 + 40,
  y: (i * 97.3) % 1700 + 100,
  size: (i % 5) * 4 + 4,
  delay: (i % 10) * 6,
}));

export const HookScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const slowdownStart = 3 * fps;
  const freezeStart = 6 * fps;

  const clockSpeed = interpolate(
    frame,
    [0, slowdownStart, freezeStart],
    [1, 0.3, 0],
    { extrapolateRight: "clamp" }
  );

  const secondAngle = (frame * clockSpeed * 6) % 360;
  const minuteAngle = (frame * clockSpeed * 0.1) % 360;
  const hourAngle = (frame * clockSpeed * 0.008) % 360;

  const bgPulse = interpolate(frame, [0, fps, 2 * fps], [0, 1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 40%, rgba(60,20,100,${0.3 + bgPulse * 0.1}) 0%, #0a0014 60%, #000 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background particles */}
      {particles.map((p) => {
        const particleFreezeOpacity = interpolate(
          frame,
          [p.delay, p.delay + 20, freezeStart],
          [0, 0.6, 0.8],
          { extrapolateRight: "clamp" }
        );
        const floatY = interpolate(
          frame,
          [0, freezeStart],
          [0, -p.size * 2 * clockSpeed],
          { extrapolateRight: "clamp" }
        );
        return (
          <Particle
            key={p.id}
            x={p.x}
            y={p.y + floatY}
            size={p.size}
            opacity={particleFreezeOpacity}
          />
        );
      })}

      {/* Top text */}
      <Interactive.Div
        name="TopText"
        style={{
          opacity: interpolate(frame, [0, fps], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          color: "rgba(200,180,255,0.9)",
          fontSize: 52,
          letterSpacing: 8,
          textTransform: "uppercase",
          marginBottom: 60,
          textAlign: "center",
        }}
      >
        Bayangkan...
      </Interactive.Div>

      {/* Clock */}
      <div
        style={{
          width: 320,
          height: 320,
          borderRadius: "50%",
          border: "4px solid rgba(180,140,255,0.5)",
          position: "relative",
          boxShadow: `0 0 60px rgba(140,80,255,${0.3 + bgPulse * 0.2}), inset 0 0 40px rgba(140,80,255,0.1)`,
          opacity: interpolate(frame, [0, fps * 0.5], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Hour markers */}
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: i % 3 === 0 ? 16 : 8,
              height: i % 3 === 0 ? 16 : 8,
              borderRadius: "50%",
              background: "rgba(200,160,255,0.8)",
              marginLeft: i % 3 === 0 ? -8 : -4,
              marginTop: i % 3 === 0 ? -8 : -4,
              translate: `${Math.sin((i / 12) * Math.PI * 2) * 130}px ${-Math.cos((i / 12) * Math.PI * 2) * 130}px`,
            }}
          />
        ))}
        <ClockHand angle={hourAngle} length={80} width={8} color="rgba(220,180,255,0.9)" />
        <ClockHand angle={minuteAngle} length={110} width={5} color="rgba(200,160,255,0.95)" />
        <ClockHand
          angle={secondAngle}
          length={130}
          width={3}
          color="#ff6b9d"
        />
        {/* Center dot */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: "#ff6b9d",
            marginLeft: -8,
            marginTop: -8,
          }}
        />
      </div>

      {/* Freeze text */}
      <Interactive.Div
        name="FreezeLabel"
        style={{
          opacity: interpolate(frame, [slowdownStart, slowdownStart + fps], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          color: "white",
          fontSize: 48,
          fontWeight: 700,
          marginTop: 60,
          textAlign: "center",
          letterSpacing: 2,
        }}
      >
        Waktu mulai...{" "}
        <span style={{ color: "#b46fff" }}>berhenti?</span>
      </Interactive.Div>

      <Interactive.Div
        name="SubLabel"
        style={{
          opacity: interpolate(frame, [freezeStart, freezeStart + fps], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          color: "rgba(200,180,255,0.7)",
          fontSize: 36,
          marginTop: 20,
          textAlign: "center",
        }}
      >
        Seperti adegan di film itu...
      </Interactive.Div>
    </AbsoluteFill>
  );
};
