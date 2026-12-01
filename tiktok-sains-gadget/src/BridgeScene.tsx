import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const BridgeScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const line1In = 0;
  const line2In = fps * 1.5;
  const line3In = fps * 3;

  const bgShift = interpolate(frame, [0, fps * 4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg,
          hsl(${240 + bgShift * 30}, 90%, ${4 + bgShift * 6}%) 0%,
          hsl(${260 + bgShift * 20}, 85%, ${6 + bgShift * 10}%) 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(100,60,200,0.3) 0%, transparent 70%)",
          scale: interpolate(frame, [0, fps * 3], ["0.5", "1.5"], {
            extrapolateRight: "clamp",
          }),
          opacity: interpolate(frame, [0, fps, fps * 4], [0, 0.8, 0.3], {
            extrapolateRight: "clamp",
          }),
        }}
      />

      <Interactive.Div
        name="Line1"
        style={{
          opacity: interpolate(frame, [line1In, line1In + fps * 0.8], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [line1In, line1In + fps * 0.8], ["0.9", "1"], {
            extrapolateRight: "clamp",
          }),
          color: "rgba(200, 180, 255, 0.8)",
          fontSize: 56,
          textAlign: "center",
          fontWeight: 300,
          marginBottom: 20,
          letterSpacing: 3,
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        Kamu gak bisa hentikan waktu...
      </Interactive.Div>

      <Interactive.Div
        name="Line2"
        style={{
          opacity: interpolate(frame, [line2In, line2In + fps * 0.8], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: `0px ${interpolate(frame, [line2In, line2In + fps * 0.8], ["40px", "0px"], {
            extrapolateRight: "clamp",
          })}`,
          color: "white",
          fontSize: 72,
          fontWeight: 900,
          textAlign: "center",
          marginBottom: 20,
          lineHeight: 1.2,
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        ...tapi kamu bisa{" "}
        <span
          style={{
            color: "#00e5ff",
            textShadow: "0 0 30px rgba(0,229,255,0.6)",
          }}
        >
          MENGUASAI
        </span>{" "}
        setiap detiknya!
      </Interactive.Div>

      {/* Animated underline */}
      <div
        style={{
          height: 4,
          borderRadius: 4,
          background: "linear-gradient(90deg, #b46fff, #00e5ff, #ff6b9d)",
          width: interpolate(frame, [line2In + fps * 0.5, line2In + fps * 1.5], [0, 700], {
            extrapolateRight: "clamp",
          }),
          marginBottom: 40,
          boxShadow: "0 0 20px rgba(0,229,255,0.5)",
        }}
      />

      <Interactive.Div
        name="Line3"
        style={{
          opacity: interpolate(frame, [line3In, line3In + fps * 0.8], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          color: "rgba(200, 200, 255, 0.7)",
          fontSize: 44,
          textAlign: "center",
          fontStyle: "italic",
        }}
      >
        Dan sains ada di pergelangan tanganmu 👇
      </Interactive.Div>
    </AbsoluteFill>
  );
};
