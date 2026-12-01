import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FeatureBadge = ({
  icon,
  label,
  delay,
  x,
  y,
  fps,
  color,
}: {
  icon: string;
  label: string;
  delay: number;
  x: number;
  y: number;
  fps: number;
  color: string;
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: interpolate(frame, [delay, delay + fps * 0.6], [0, 1], {
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        scale: interpolate(frame, [delay, delay + fps * 0.6], ["0.6", "1"], {
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        border: `1px solid ${color}60`,
        borderRadius: 100,
        padding: "14px 24px",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ fontSize: 36 }}>{icon}</span>
      <span style={{ color: "white", fontSize: 30, fontWeight: 600 }}>{label}</span>
    </div>
  );
};

const SmartWatch = ({ enterFrame, fps }: { enterFrame: number; fps: number }) => {
  const frame = useCurrentFrame();

  const watchOpacity = interpolate(frame, [enterFrame, enterFrame + fps], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const watchScale = interpolate(frame, [enterFrame, enterFrame + fps * 1.2], ["0.5", "1"], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const glowPulse = Math.sin((frame / fps) * Math.PI * 2) * 0.3 + 0.7;
  const currentTime = new Date();
  const hours = String(currentTime.getHours()).padStart(2, "0");
  const mins = String(currentTime.getMinutes()).padStart(2, "0");

  return (
    <div
      style={{
        opacity: watchOpacity,
        scale: watchScale,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Watch body */}
      <div
        style={{
          width: 300,
          height: 340,
          borderRadius: 60,
          background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          border: "3px solid rgba(0,229,255,0.3)",
          boxShadow: `0 0 60px rgba(0,229,255,${glowPulse * 0.4}), 0 20px 60px rgba(0,0,0,0.5)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Screen glow */}
        <div
          style={{
            position: "absolute",
            inset: 8,
            borderRadius: 54,
            background: "linear-gradient(135deg, rgba(0,229,255,0.05) 0%, rgba(180,100,255,0.1) 100%)",
            border: "1px solid rgba(0,229,255,0.1)",
          }}
        />

        {/* Time display */}
        <div
          style={{
            color: "white",
            fontSize: 72,
            fontWeight: 200,
            letterSpacing: 4,
            fontVariantNumeric: "tabular-nums",
            zIndex: 1,
          }}
        >
          {hours}:{mins}
        </div>

        {/* Health stats row */}
        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 12,
            zIndex: 1,
          }}
        >
          {[
            { icon: "❤️", val: "72 bpm" },
            { icon: "🔥", val: "320 kal" },
          ].map((s) => (
            <div
              key={s.val}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(255,255,255,0.08)",
                borderRadius: 20,
                padding: "6px 16px",
              }}
            >
              <span style={{ fontSize: 24 }}>{s.icon}</span>
              <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 22 }}>{s.val}</span>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: 20,
            width: 180,
            height: 6,
            borderRadius: 3,
            background: "linear-gradient(90deg, #00e5ff, #b46fff)",
            zIndex: 1,
          }}
        />
      </div>

      {/* Watch band */}
      <div
        style={{
          width: 220,
          height: 60,
          background: "linear-gradient(180deg, #1a1a2e, #0d0d1a)",
          borderRadius: "0 0 20px 20px",
          border: "1px solid rgba(255,255,255,0.1)",
          borderTop: "none",
          marginTop: -4,
        }}
      />
      <div
        style={{
          width: 220,
          height: 50,
          background: "linear-gradient(180deg, #0d0d1a, #1a1a2e)",
          borderRadius: "20px 20px 0 0",
          border: "1px solid rgba(255,255,255,0.1)",
          borderBottom: "none",
          marginTop: -340 - 60,
          marginBottom: 340 + 60,
        }}
      />
    </div>
  );
};

export const ProductScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const watchEnter = fps * 0;
  const titleIn = fps * 1.2;
  const featuresIn = fps * 2.2;
  const ctaIn = fps * 5;
  const priceIn = fps * 6;

  const features = [
    { icon: "⏱️", label: "Time Management", delay: featuresIn, x: 60, y: 980, color: "#00e5ff" },
    { icon: "❤️", label: "Monitor Kesehatan", delay: featuresIn + fps * 0.4, x: 60, y: 1060, color: "#ff6b9d" },
    { icon: "🔔", label: "Smart Notifikasi", delay: featuresIn + fps * 0.8, x: 60, y: 1140, color: "#b46fff" },
    { icon: "🔋", label: "Baterai 7 Hari", delay: featuresIn + fps * 1.2, x: 60, y: 1220, color: "#00ff88" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #000510 0%, #001a3e 40%, #000820 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Top title */}
      <Interactive.Div
        name="ProductTitle"
        style={{
          opacity: interpolate(frame, [titleIn, titleIn + fps * 0.8], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: `0px ${interpolate(frame, [titleIn, titleIn + fps * 0.8], ["-30px", "0px"], {
            extrapolateRight: "clamp",
          })}`,
          color: "white",
          fontSize: 52,
          fontWeight: 900,
          textAlign: "center",
          marginTop: 100,
          marginBottom: 40,
          lineHeight: 1.3,
          paddingLeft: 50,
          paddingRight: 50,
        }}
      >
        Kuasai Waktumu dengan{" "}
        <span style={{ color: "#00e5ff", textShadow: "0 0 20px rgba(0,229,255,0.6)" }}>
          Smartwatch Ini
        </span>
      </Interactive.Div>

      {/* Watch */}
      <SmartWatch enterFrame={watchEnter} fps={fps} />

      {/* Features */}
      {features.map((f) => (
        <FeatureBadge key={f.label} {...f} fps={fps} />
      ))}

      {/* CTA Box */}
      <Interactive.Div
        name="CTABox"
        style={{
          position: "absolute",
          bottom: 180,
          left: 60,
          right: 60,
          opacity: interpolate(frame, [ctaIn, ctaIn + fps * 0.8], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [ctaIn, ctaIn + fps * 0.8], ["0.9", "1"], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          }),
          background: "linear-gradient(135deg, #00e5ff, #b46fff)",
          borderRadius: 24,
          padding: "30px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          boxShadow: "0 20px 60px rgba(0,229,255,0.3)",
        }}
      >
        <div style={{ color: "white", fontSize: 44, fontWeight: 900, letterSpacing: 1 }}>
          🛒 Link Ada di Bio!
        </div>
        <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 32 }}>
          Klik sekarang sebelum kehabisan 🔥
        </div>
      </Interactive.Div>

      {/* Price badge */}
      <Interactive.Div
        name="PriceBadge"
        style={{
          position: "absolute",
          bottom: 80,
          right: 60,
          opacity: interpolate(frame, [priceIn, priceIn + fps * 0.6], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          }),
          scale: interpolate(frame, [priceIn, priceIn + fps * 0.6], ["0.5", "1"], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          }),
          background: "#ff4757",
          borderRadius: 20,
          padding: "14px 28px",
          color: "white",
          fontSize: 36,
          fontWeight: 900,
          boxShadow: "0 8px 30px rgba(255,71,87,0.5)",
        }}
      >
        Diskon 40% 🎁
      </Interactive.Div>
    </AbsoluteFill>
  );
};
