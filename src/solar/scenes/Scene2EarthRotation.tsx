import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO, FONT_SANS } from "../theme";
import {
  DeepSpaceBackground,
  EarthSVG,
  ScientificCard,
  TelemetryPill,
} from "../svgComponents";

export const Scene2EarthRotation: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Earth coordinates and dimensions in this zoomed-in view
  const earthX = 580;
  const earthY = 540;
  const earthRadius = 140;

  // Earth spins on its axis (prógrado: Oeste para Leste)
  const rotationDeg = frame * 2.8;

  // Solar rays originate from the left (sunAngleRad = PI, pointing to the right)
  const sunAngleRad = Math.PI;

  // Real-time simulated time of day counter (0h to 24h)
  const hoursElapsed = ((frame * 0.08) % 24).toFixed(1);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <DeepSpaceBackground />

      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <marker
            id="rayArrow"
            markerWidth="7"
            markerHeight="7"
            refX="5"
            refY="2.5"
            orient="auto"
          >
            <polygon points="0,0 5,2.5 0,5" fill={ASTRO.goldBright} />
          </marker>
        </defs>

        {/* Incoming Parallel Solar Rays (Fluxo de Radiação Solar) */}
        <g stroke={ASTRO.goldBright} strokeWidth="1" opacity={0.65}>
          {[-260, -200, -140, -80, -20, 40, 100, 160, 220, 280].map((offsetY, i) => {
            const rayPulse = Math.sin((frame * 0.1 + i) % Math.PI);
            const lineStartX = 80;
            const lineEndX = earthX - earthRadius - 40;
            return (
              <g key={i}>
                <line
                  x1={lineStartX}
                  y1={earthY + offsetY}
                  x2={lineEndX}
                  y2={earthY + offsetY}
                  strokeDasharray="6,8"
                  markerEnd="url(#rayArrow)"
                  opacity={0.4 + rayPulse * 0.3}
                />
              </g>
            );
          })}
        </g>

        {/* Solar Radiation Banner on Left */}
        <g transform={`translate(100, ${earthY - 290})`}>
          <text
            fill={ASTRO.goldBright}
            fontFamily={FONT_MONO}
            fontSize="10"
            letterSpacing="2"
            fontWeight="500"
          >
            RADIAÇÃO SOLAR INCIDENTE
          </text>
          <text
            y="15"
            fill={ASTRO.textMuted}
            fontFamily={FONT_SANS}
            fontSize="10"
            fontWeight="300"
          >
            Constante Solar: I_0 ≈ 1.361 W/m²
          </text>
        </g>

        {/* Ecliptic Orbital Plane Reference Line (Horizontal) */}
        <line
          x1={earthX - 320}
          y1={earthY}
          x2={earthX + 320}
          y2={earthY}
          stroke={ASTRO.textMuted}
          strokeWidth="0.8"
          strokeDasharray="2,5"
          opacity={0.45}
        />
        <text
          x={earthX - 310}
          y={earthY - 8}
          fill={ASTRO.textMuted}
          fontFamily={FONT_MONO}
          fontSize="9"
          letterSpacing="1"
        >
          PLANO DA ECLÍPTICA
        </text>

        {/* True Vertical Orbital Normal (Perpendicular à Eclíptica) */}
        <line
          x1={earthX}
          y1={earthY - 260}
          x2={earthX}
          y2={earthY + 260}
          stroke={ASTRO.textMuted}
          strokeWidth="0.8"
          strokeDasharray="2,5"
          opacity={0.5}
        />
        <text
          x={earthX + 8}
          y={earthY - 245}
          fill={ASTRO.textMuted}
          fontFamily={FONT_MONO}
          fontSize="9"
          letterSpacing="1"
        >
          NORMAL ORBITAL (90°)
        </text>

        {/* Zoomed Detailed Earth */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={earthRadius}
          axialTiltDeg={23.44}
          rotationAngleDeg={rotationDeg}
          sunAngleRad={sunAngleRad}
          prefix="s2-earth"
          showAxisDetails={true}
          showLabels={false}
        />

        {/* Annotation Callouts for Day & Night Hemispheres */}
        <g transform={`translate(${earthX - earthRadius * 0.6}, ${earthY + earthRadius + 45})`}>
          <circle cx="0" cy="0" r="3" fill={ASTRO.goldBright} />
          <line x1="0" y1="0" x2="0" y2="15" stroke={ASTRO.goldBright} strokeWidth="0.8" />
          <text
            x="0"
            y="30"
            fill={ASTRO.goldBright}
            fontFamily={FONT_MONO}
            fontSize="10"
            textAnchor="middle"
            letterSpacing="1"
          >
            HEMISFÉRIO DIURNO
          </text>
          <text
            x="0"
            y="43"
            fill={ASTRO.textSecondary}
            fontFamily={FONT_SANS}
            fontSize="9"
            textAnchor="middle"
            fontWeight="300"
          >
            Face voltada para o Sol
          </text>
        </g>

        <g transform={`translate(${earthX + earthRadius * 0.6}, ${earthY + earthRadius + 45})`}>
          <circle cx="0" cy="0" r="3" fill={ASTRO.cyanDim} />
          <line x1="0" y1="0" x2="0" y2="15" stroke={ASTRO.cyanDim} strokeWidth="0.8" />
          <text
            x="0"
            y="30"
            fill={ASTRO.cyan}
            fontFamily={FONT_MONO}
            fontSize="10"
            textAnchor="middle"
            letterSpacing="1"
          >
            HEMISFÉRIO NOTURNO
          </text>
          <text
            x="0"
            y="43"
            fill={ASTRO.textSecondary}
            fontFamily={FONT_SANS}
            fontSize="9"
            textAnchor="middle"
            fontWeight="300"
          >
            Sombra do terminador
          </text>
        </g>
      </svg>

      {/* Scientific Explanatory Card */}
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
          category="CINEMÁTICA PLANETÁRIA // ETAPA 02"
          title="Rotação Axial da Terra"
          subtitle="Inclinação de 23,44° & Ciclo Circadiano"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            A Terra gira em torno de seu próprio eixo polar no sentido <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>prógrado</strong> (de Oeste para Leste). Uma volta completa em relação às estrelas distantes (dia sideral) dura exatamente <strong style={{ color: "#ffffff", fontWeight: 400 }}>23h 56m 04s</strong>, gerando a alternância contínua entre dia e noite.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            O eixo de rotação possui uma inclinação de <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>23,44° (23° 26')</strong> em relação à perpendicular da eclíptica. Essa inclinação constante no espaço faz com que a radiação solar incida em ângulos diferentes durante a translação, originando as <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>quatro estações do ano</strong>.
          </p>

          {/* Telemetry Metric Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 12,
            }}
          >
            <TelemetryPill label="Inclinação Axial" value="23,44°" unit="obliquidade" accent={ASTRO.goldBright} />
            <TelemetryPill label="Dia Sideral" value="23h 56m 04s" unit="" accent="#ffffff" />
            <TelemetryPill label="Velocidade Equatorial" value="1.670" unit="km/h" accent={ASTRO.cyan} />
            <TelemetryPill
              label="Ciclo Diurno Simulado"
              value={`${hoursElapsed}h`}
              unit="/ 24h"
              accent={ASTRO.cyan}
            />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
