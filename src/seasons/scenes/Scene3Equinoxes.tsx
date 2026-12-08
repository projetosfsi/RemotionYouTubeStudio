import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, ScientificCard, TelemetryPill } from "../../solar/svgComponents";

export const Scene3Equinoxes: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const earthX = 560;
  const earthY = 540;
  const radius = 135;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Incoming Parallel Solar Rays from Left */}
        <g stroke={ASTRO.goldBright} strokeWidth="1.2" opacity={0.6}>
          {[-200, -130, -60, 0, 60, 130, 200].map((offsetY, i) => (
            <line
              key={i}
              x1={60}
              y1={earthY + offsetY}
              x2={earthX - radius - 20}
              y2={earthY + offsetY}
              strokeDasharray="6,6"
            />
          ))}
        </g>

        {/* Perpendicular Ray exactly at Equator (0°) */}
        <g stroke={ASTRO.cyan} strokeWidth="2">
          <line x1={60} y1={earthY} x2={earthX - radius} y2={earthY} />
          <circle cx={earthX - radius} cy={earthY} r="4" fill={ASTRO.cyan} />
          <text
            x={earthX - radius - 40}
            y={earthY - 10}
            fill={ASTRO.cyan}
            fontFamily={FONT_MONO}
            fontSize="10"
            letterSpacing="1"
            textAnchor="end"
          >
            ZÊNITE NO EQUADOR (0°00')
          </text>
        </g>

        {/* Earth in Equinox Orientation (Terminator aligns directly with poles) */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={radius}
          axialTiltDeg={0} // Apparent tilt to Sun is 0 at equinox!
          rotationAngleDeg={frame * 2.5}
          sunAngleRad={Math.PI}
          prefix="sea3-earth"
          showAxisDetails={true}
          showLabels={false}
        />

        {/* Vertical Terminator Line Cutting Exactly Through Poles */}
        <line
          x1={earthX}
          y1={earthY - radius * 1.3}
          x2={earthX}
          y2={earthY + radius * 1.3}
          stroke={ASTRO.cyan}
          strokeWidth="1.2"
          strokeDasharray="4,4"
          opacity={0.8}
        />
        <text
          x={earthX + 10}
          y={earthY - radius * 1.25}
          fill={ASTRO.cyan}
          fontFamily={FONT_MONO}
          fontSize="9"
          letterSpacing="1"
        >
          TERMINADOR CORTA AMBOS OS POLOS
        </text>
      </svg>

      {/* Auto-fitting Banner */}
      <div
        style={{
          position: "absolute",
          left: earthX,
          top: earthY - radius - 80,
          transform: "translateX(-50%)",
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: "rgba(6, 11, 25, 0.92)",
          border: `1px solid ${ASTRO.cyan}`,
          borderRadius: 6,
          padding: "8px 24px",
          backdropFilter: "blur(10px)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: ASTRO.cyan,
            boxShadow: `0 0 10px ${ASTRO.cyan}`,
          }}
        />
        <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#ffffff", letterSpacing: 1.5 }}>
          EQUINÓCIO: SIMETRIA GLOBAL & DURAÇÃO IDÊNTICA (12H / 12H)
        </span>
      </div>

      {/* Scientific Card */}
      <div
        style={{
          position: "absolute",
          top: 135,
          right: 70,
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 20}px)`,
        }}
      >
        <ScientificCard
          category="SIMETRIA GLOBAL // ETAPA 03"
          title="Os Equinócios da Terra"
          subtitle="Aequalitas Noctis & Equilíbrio Térmico"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            A palavra "equinócio" deriva do latim <em style={{ color: "#ffffff" }}>aequinoctium</em> ("noite igual"). Ocorre duas vezes ao ano (março e setembro), quando o plano do Equador terrestre alinha-se perfeitamente ao centro do disco solar.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Nesses dias, a linha do terminador (que divide luz e sombra) corta a Terra exatamente de polo a polo. Em qualquer latitude do planeta — de Quito a Reykjavik —, o dia e a noite duram precisamente <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>12 horas cada</strong>.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Duração do Dia" value="12h 00m" unit="em todas as latitudes" accent={ASTRO.cyan} />
            <TelemetryPill label="Duração da Noite" value="12h 00m" unit="simetria perfeita" accent="#ffffff" />
            <TelemetryPill label="Ponto Subsolar" value="0° 00'" unit="Linha do Equador" accent={ASTRO.goldBright} />
            <TelemetryPill label="Ponto Vernal" value="Ponto Áries (♈)" unit="referencial astronômico" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
