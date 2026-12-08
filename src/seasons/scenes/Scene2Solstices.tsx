import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, ScientificCard, TelemetryPill } from "../../solar/svgComponents";

export const Scene2Solstices: React.FC = () => {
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
          {[-220, -150, -80, -20, 50, 120, 190].map((offsetY, i) => (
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

        {/* Perpendicular Ray at Tropic of Cancer (23.4° N) */}
        <g stroke={ASTRO.goldBright} strokeWidth="2">
          <line x1={60} y1={earthY - radius * 0.4} x2={earthX - radius * 0.9} y2={earthY - radius * 0.4} />
          <circle cx={earthX - radius * 0.9} cy={earthY - radius * 0.4} r="4" fill={ASTRO.goldBright} />
          <text
            x={earthX - radius - 40}
            y={earthY - radius * 0.4 - 10}
            fill={ASTRO.goldBright}
            fontFamily={FONT_MONO}
            fontSize="10"
            letterSpacing="1"
            textAnchor="end"
          >
            RAIO PERPENDICULAR (90° NO ZÊNITE)
          </text>
        </g>

        {/* Earth in June Solstice Orientation (North Pole inclined towards incoming sun on left) */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={radius}
          axialTiltDeg={-23.44} // Tilted towards the Sun on the left
          rotationAngleDeg={frame * 2.5}
          sunAngleRad={Math.PI}
          prefix="sea2-earth"
          showAxisDetails={true}
          showLabels={false}
        />

        {/* Arctic Circle Midnight Sun Indicator */}
        <g transform={`translate(${earthX - 40}, ${earthY - radius * 1.05})`}>
          <rect x="-95" y="-14" width="190" height="28" rx="4" fill="rgba(6, 11, 25, 0.85)" stroke={ASTRO.cyan} strokeWidth="1" />
          <text y="4" fill={ASTRO.cyan} fontFamily={FONT_MONO} fontSize="9" textAnchor="middle" letterSpacing="1">
            SOL DA MEIA-NOITE (24H LUZ)
          </text>
        </g>

        {/* Antarctic Circle Polar Night Indicator */}
        <g transform={`translate(${earthX + 40}, ${earthY + radius * 1.05})`}>
          <rect x="-95" y="-14" width="190" height="28" rx="4" fill="rgba(6, 11, 25, 0.85)" stroke={ASTRO.textMuted} strokeWidth="1" />
          <text y="4" fill={ASTRO.textMuted} fontFamily={FONT_MONO} fontSize="9" textAnchor="middle" letterSpacing="1">
            NOITE POLAR (24H ESCURIDÃO)
          </text>
        </g>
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
          border: `1px solid ${ASTRO.goldBright}`,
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
            backgroundColor: ASTRO.goldBright,
            boxShadow: `0 0 10px ${ASTRO.goldBright}`,
          }}
        />
        <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#ffffff", letterSpacing: 1.5 }}>
          SOLSTÍCIO DE JUNHO: MÁXIMA INSOLAÇÃO NO HEMISFÉRIO NORTE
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
          category="ASSIMETRIA TÉRMICA // ETAPA 02"
          title="Os Solstícios de Verão & Inverno"
          subtitle="Zênite nos Trópicos & Fenômenos Polares"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            No solstício de junho, o Hemisfério Norte atinge sua inclinação máxima em direção ao Sol. A luz incide a um ângulo perpendicular de <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>90° no Trópico de Câncer</strong> (23,44° N), concentrando a energia térmica em sua densidade máxima.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Acima do Círculo Polar Ártico (66,56° N), a rotação inteira da Terra ocorre sob o hemisfério diurno, originando o <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>Sol da Meia-Noite</strong>. Simultaneamente, o Polo Sul permanece mergulhado na <strong style={{ color: ASTRO.textMuted, fontWeight: 400 }}>Noite Polar</strong> contínua.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Latitude do Zênite" value="23° 26' N" unit="Trópico de Câncer" accent={ASTRO.goldBright} />
            <TelemetryPill label="Dia Polar Ártico" value="24h 00m" unit="insolação ininterrupta" accent={ASTRO.cyan} />
            <TelemetryPill label="Ângulo no Polo Sul" value="0° (rasante)" unit="sem iluminação" accent={ASTRO.textMuted} />
            <TelemetryPill label="Fluxo Térmico" value="1.361" unit="W/m² (zênite)" accent="#ffffff" />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
