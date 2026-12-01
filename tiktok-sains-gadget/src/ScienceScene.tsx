import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FormulaChar = ({ char, delay, fps }: { char: string; delay: number; fps: number }) => {
  const frame = useCurrentFrame();
  return (
    <span
      style={{
        opacity: interpolate(frame, [delay, delay + fps * 0.4], [0, 1], {
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        display: "inline-block",
        translate: `0px ${interpolate(frame, [delay, delay + fps * 0.4], ["20px", "0px"], {
          extrapolateRight: "clamp",
        })}`,
      }}
    >
      {char}
    </span>
  );
};

const wavePath = (t: number, amplitude: number, wavelength: number, phase: number) =>
  amplitude * Math.sin((t / wavelength) * Math.PI * 2 + phase);

export const ScienceScene = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const titleIn = 0;
  const formulaIn = fps * 1.5;
  const explanation1In = fps * 3;
  const explanation2In = fps * 5.5;
  const explanation3In = fps * 8;
  const waveIn = fps * 2;

  const formula = "E = mc²";

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0a0014 0%, #000a2e 60%, #001a3e 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Wave background */}
      <svg
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0.3 }}
        viewBox="0 0 1080 1920"
      >
        {Array.from({ length: 5 }, (_, row) => {
          const pts = Array.from({ length: 100 }, (_, i) => {
            const x = (i / 99) * 1080;
            const phase = (frame / fps) * Math.PI * 2 + row * 0.7;
            const amplitude = interpolate(frame, [waveIn, waveIn + fps], [0, 30], {
              extrapolateRight: "clamp",
            });
            const y = 300 + row * 300 + wavePath(i, amplitude, 15, phase);
            return `${x},${y}`;
          });
          return (
            <polyline
              key={row}
              points={pts.join(" ")}
              fill="none"
              stroke={`hsl(${200 + row * 20}, 80%, 60%)`}
              strokeWidth="2"
            />
          );
        })}
      </svg>

      {/* Title */}
      <Interactive.Div
        name="ScienceTitle"
        style={{
          opacity: interpolate(frame, [titleIn, titleIn + fps], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [titleIn, titleIn + fps], ["0.8", "1"], {
            extrapolateRight: "clamp",
          }),
          color: "#00e5ff",
          fontSize: 56,
          fontWeight: 900,
          textAlign: "center",
          marginBottom: 20,
          textShadow: "0 0 30px rgba(0,229,255,0.5)",
          letterSpacing: 2,
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        Ternyata... WAKTU memang bisa{" "}
        <span style={{ color: "#ff6b9d" }}>melambat!</span>
      </Interactive.Div>

      {/* Einstein formula */}
      <Interactive.Div
        name="Formula"
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: 40,
          fontSize: 100,
          fontWeight: 900,
          color: "#fff",
          letterSpacing: 4,
          fontStyle: "italic",
          filter: `drop-shadow(0 0 20px rgba(180,100,255,0.8))`,
        }}
      >
        {formula.split("").map((char, i) => (
          <FormulaChar
            key={i}
            char={char === " " ? " " : char}
            delay={formulaIn + i * 4}
            fps={fps}
          />
        ))}
      </Interactive.Div>

      {/* Divider */}
      <div
        style={{
          width: interpolate(frame, [formulaIn + fps, formulaIn + fps * 1.5], [0, 700], {
            extrapolateRight: "clamp",
          }),
          height: 2,
          background: "linear-gradient(90deg, transparent, #b46fff, transparent)",
          marginBottom: 40,
        }}
      />

      {/* Explanation cards */}
      {[
        {
          emoji: "🚀",
          text: "Semakin cepat kamu bergerak...",
          sub: "mendekati kecepatan cahaya",
          delay: explanation1In,
          color: "#b46fff",
        },
        {
          emoji: "⏱️",
          text: "Semakin LAMBAT waktu berjalan!",
          sub: "ini disebut Time Dilation",
          delay: explanation2In,
          color: "#00e5ff",
        },
        {
          emoji: "👨‍🔬",
          text: "Sudah dibuktikan Einstein",
          sub: "Teori Relativitas, 1905",
          delay: explanation3In,
          color: "#ff6b9d",
        },
      ].map((item, i) => (
        <Interactive.Div
          key={i}
          name={`ExplainCard${i}`}
          style={{
            opacity: interpolate(frame, [item.delay, item.delay + fps * 0.8], [0, 1], {
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: `${interpolate(frame, [item.delay, item.delay + fps * 0.8], ["-60px", "0px"], {
              extrapolateRight: "clamp",
            })} 0px`,
            display: "flex",
            alignItems: "center",
            gap: 20,
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${item.color}40`,
            borderLeft: `4px solid ${item.color}`,
            borderRadius: 16,
            padding: "20px 32px",
            marginBottom: 20,
            width: 860,
          }}
        >
          <span style={{ fontSize: 56 }}>{item.emoji}</span>
          <div>
            <div style={{ color: "white", fontSize: 36, fontWeight: 700 }}>
              {item.text}
            </div>
            <div style={{ color: item.color, fontSize: 28, marginTop: 4 }}>
              {item.sub}
            </div>
          </div>
        </Interactive.Div>
      ))}
    </AbsoluteFill>
  );
};
