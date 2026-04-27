import type { DomeState } from "./stages";

type Props = { dome: DomeState };

export function HeatDome({ dome }: Props) {
  const { x, y, rx, ry, intensity, pulse } = dome;

  return (
    <svg
      className="heat-dome-svg"
      viewBox="0 0 2400 1600"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <defs>
        <radialGradient id="heatCore" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff3d9" stopOpacity={0.95 * intensity} />
          <stop offset="12%" stopColor="#ffcf7a" stopOpacity={0.85 * intensity} />
          <stop offset="30%" stopColor="#f08a3a" stopOpacity={0.7 * intensity} />
          <stop offset="55%" stopColor="#c43d18" stopOpacity={0.45 * intensity} />
          <stop offset="78%" stopColor="#6e1a10" stopOpacity={0.22 * intensity} />
          <stop offset="100%" stopColor="#2a0a08" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="heatHalo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ff9540" stopOpacity={0.15 * intensity} />
          <stop offset="60%" stopColor="#b53a18" stopOpacity={0.08 * intensity} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </radialGradient>
        <filter id="domeBlur">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <ellipse cx={x} cy={y} rx={rx * 1.55} ry={ry * 1.55} fill="url(#heatHalo)" filter="url(#domeBlur)" />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#heatCore)" filter="url(#domeBlur)" />

      {pulse &&
        Array.from({ length: 7 }).map((_, i) => (
          <ellipse
            key={`wave-${i}`}
            cx={x}
            cy={y}
            rx={rx}
            ry={ry}
            fill="url(#heatCore)"
            opacity="0"
            style={{
              mixBlendMode: "screen",
              transformOrigin: `${x}px ${y}px`,
              animation: `domeWave 4.2s linear ${i * 0.6}s infinite`,
              filter: "url(#domeBlur)",
            }}
          />
        ))}

      {intensity > 0.55 &&
        [0.35, 0.55, 0.75, 0.92].map((f, i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={rx * f}
            ry={ry * f}
            fill="none"
            stroke="#ffb060"
            strokeWidth="1.5"
            strokeDasharray="3 10"
            opacity={0.25 * ((intensity - 0.5) * 2)}
          />
        ))}
    </svg>
  );
}
