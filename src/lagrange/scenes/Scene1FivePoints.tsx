import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, ScientificCard, SunSVG, TelemetryPill } from "../../solar/svgComponents";

export const Scene1FivePoints: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const sunX = 460;
  const sunY = 540;
  const earthX = 760;
  const earthY = 540;
  const orbitR = 300;

  // The 5 Lagrange points in the Sun-Earth rotating frame:
  // L1: between Sun and Earth
  const l1X = 705;
  const l1Y = 540;

  // L2: outside Earth
  const l2X = 815;
  const l2Y = 540;

  // L3: opposite side of Sun
  const l3X = 160;
  const l3Y = 540;

  // L4: 60° ahead
  const l4X = sunX + Math.cos(Math.PI / 3) * orbitR;
  const l4Y = sunY - Math.sin(Math.PI / 3) * orbitR;

  // L5: 60° behind
  const l5X = sunX + Math.cos(Math.PI / 3) * orbitR;
  const l5Y = sunY + Math.sin(Math.PI / 3) * orbitR;

  const points = [
    { name: "L1", x: l1X, y: l1Y, use: "SOHO / Observação Solar" },
    { name: "L2", x: l2X, y: l2Y, use: "James Webb (JWST)" },
    { name: "L3", x: l3X, y: l3Y, use: "Oposição Oculta" },
    { name: "L4", x: l4X, y: l4Y, use: "Troianos (+60°)" },
    { name: "L5", x: l5X, y: l5Y, use: "Troianos (-60°)" },
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Earth's Orbit Path */}
        <circle cx={sunX} cy={sunY} r={orbitR} fill="none" stroke={ASTRO.cyanDim} strokeWidth="1" strokeDasharray="4,6" />

        {/* Equipotential Roche Contour Lines (Simulated Gravity Wells) */}
        <g stroke="rgba(56, 189, 248, 0.15)" strokeWidth="0.8" fill="none">
          <circle cx={sunX} cy={sunY} r={120} />
          <circle cx={sunX} cy={sunY} r={180} />
          <circle cx={earthX} cy={earthY} r={35} />
          <circle cx={earthX} cy={earthY} r={55} />
          {/* Connecting 8-shape Roche lobe contour */}
          <path d={`M ${sunX} ${sunY - 140} C ${l1X} ${sunY - 70}, ${l1X} ${sunY + 70}, ${sunX} ${sunY + 140} C ${sunX - 140} ${sunY + 140}, ${sunX - 140} ${sunY - 140}, ${sunX} ${sunY - 140}`} />
        </g>

        {/* Equilateral Triangle to L4 and L5 (60° lines) */}
        <g stroke={ASTRO.goldBright} strokeWidth="1" strokeDasharray="3,4" opacity={0.5}>
          <line x1={sunX} y1={sunY} x2={l4X} y2={l4Y} />
          <line x1={earthX} y1={earthY} x2={l4X} y2={l4Y} />
          <line x1={sunX} y1={sunY} x2={l5X} y2={l5Y} />
          <line x1={earthX} y1={earthY} x2={l5X} y2={l5Y} />
        </g>

        {/* Axis of Syzygy Line through Sun, L3, L1, Earth, L2 */}
        <line x1={80} y1={540} x2={880} y2={540} stroke={ASTRO.textMuted} strokeWidth="0.8" strokeDasharray="2,6" opacity={0.5} />

        {/* Lagrange Points Reticles and Labels */}
        {points.map((pt, i) => (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r="5" fill="none" stroke={ASTRO.goldBright} strokeWidth="1.5" />
            <circle cx={pt.x} cy={pt.y} r="2" fill={ASTRO.goldBright} />
            <text
              x={pt.x}
              y={pt.y - 12}
              fill={ASTRO.goldBright}
              fontFamily={FONT_MONO}
              fontSize="11"
              fontWeight="500"
              textAnchor="middle"
            >
              {pt.name}
            </text>
            <text
              x={pt.x}
              y={pt.y + 16}
              fill={ASTRO.cyan}
              fontFamily={FONT_MONO}
              fontSize="8"
              textAnchor="middle"
            >
              {pt.use}
            </text>
          </g>
        ))}

        {/* Central Sun */}
        <SunSVG x={sunX} y={sunY} radius={48} prefix="lag1-sun" showLabels={true} />

        {/* Earth */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={22}
          rotationAngleDeg={frame * 5}
          sunAngleRad={Math.PI}
          prefix="lag1-earth"
          showAxisDetails={false}
          showLabels={true}
        />
      </svg>

      {/* Auto-fitting Banner */}
      <div
        style={{
          position: "absolute",
          left: sunX + 60,
          top: sunY - orbitR - 60,
          transform: "translateX(-50%)",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "rgba(6, 11, 25, 0.9)",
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
        <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#ffffff", letterSpacing: 1.2 }}>
          EQUILÍBRIO GRAVITACIONAL DE TRÊS CORPOS: POTENCIAL EFETIVO NULO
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
          category="MECÂNICA CELESTE // ETAPA 01"
          title="Os 5 Pontos de Lagrange"
          subtitle="Equilíbrio Gravitacional & Referencial Rotatório"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            Descobertos pelo matemático Leonhard Euler e Joseph-Louis Lagrange em 1772, os Pontos de Lagrange são posições no espaço onde as <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>atrações gravitacionais combinadas de dois corpos massivos</strong> (Sol e Terra) igualam-se exatamente à força centrífuga necessária para que um terceiro corpo de massa desprezível orbite em perfeita sincronia.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Os pontos <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>L1, L2 e L3</strong> alinham-se ao longo do eixo Sol-Terra (equilíbrio metaestável), enquanto <strong style={{ color: "#ffffff", fontWeight: 400 }}>L4 e L5</strong> formam triângulos equiláteros perfeitos a 60° na órbita, constituindo poços estáveis.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Pontos Colineares" value="L1, L2, L3" unit="equilíbrio instável" accent={ASTRO.goldBright} />
            <TelemetryPill label="Pontos Triangulares" value="L4, L5" unit="estabilidade de Coriolis" accent={ASTRO.cyan} />
            <TelemetryPill label="Distância Terra-L2" value="1,50M" unit="km (~4× dist. da Lua)" accent="#ffffff" />
            <TelemetryPill label="Sincronismo" value="1 Ano" unit="período idêntico à Terra" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
