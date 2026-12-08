import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO, FONT_SANS } from "../theme";
import {
  DeepSpaceBackground,
  EarthSVG,
  MoonSVG,
  ScientificCard,
  TelemetryPill,
} from "../svgComponents";

export const Scene3MoonOrbit: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const earthX = 580;
  const earthY = 540;
  const earthRadius = 52;
  const moonOrbitRadius = 240;

  // 1 full lunar orbit across 300 frames (representing 27.32 days)
  // Starting near the Sun side (New Moon) at angle = Math.PI
  const moonAngle = Math.PI + (frame * 1.2 * Math.PI) / 180;
  const moonX = earthX + Math.cos(moonAngle) * moonOrbitRadius;
  const moonY = earthY + Math.sin(moonAngle) * moonOrbitRadius;

  // Sunlight comes from the left (x = -Infinity), so sunAngle is PI (pointing to the right)
  const sunAngleRad = Math.PI;

  // Earth's rotation on its own axis (smooth 3D spin)
  const earthRotationDeg = frame * 4;

  // Determine current lunar phase based on angle relative to sun
  // angle normalized: 0 at Full Moon (opposite sun), PI at New Moon (facing sun)
  const normAngle = ((moonAngle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

  let phaseName = "Lua Cheia";
  let phasePct = 100;
  if (normAngle >= 0.75 * Math.PI && normAngle < 1.25 * Math.PI) {
    phaseName = "Lua Nova";
    phasePct = 0;
  } else if (normAngle >= 1.25 * Math.PI && normAngle < 1.75 * Math.PI) {
    phaseName = "Quarto Crescente";
    phasePct = 50;
  } else if (normAngle >= 1.75 * Math.PI || normAngle < 0.25 * Math.PI) {
    phaseName = "Lua Cheia";
    phasePct = 100;
  } else {
    phaseName = "Quarto Minguante";
    phasePct = 50;
  }

  // Days elapsed in the lunar cycle (0 to 27.32 days)
  const lunarDays = interpolate(frame, [0, 300], [0, 27.32]).toFixed(1);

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
            id="orbitArrow"
            markerWidth="7"
            markerHeight="7"
            refX="5"
            refY="2.5"
            orient="auto"
          >
            <polygon points="0,0 5,2.5 0,5" fill={ASTRO.cyan} />
          </marker>
        </defs>

        {/* Sunlight directional guides from left */}
        <g stroke={ASTRO.goldBright} opacity={0.4} strokeDasharray="4,6">
          <line x1="80" y1="260" x2="380" y2="260" />
          <line x1="80" y1="540" x2="380" y2="540" />
          <line x1="80" y1="820" x2="380" y2="820" />
        </g>
        <text
          x="100"
          y="245"
          fill={ASTRO.goldBright}
          fontFamily={FONT_MONO}
          fontSize="9"
          letterSpacing="1.5"
        >
          LUZ SOLAR (DIREÇÃO DO SOL)
        </text>

        {/* Lunar Orbit Track (Dashed Circle) */}
        <circle
          cx={earthX}
          cy={earthY}
          r={moonOrbitRadius}
          fill="none"
          stroke={ASTRO.cyanDim}
          strokeWidth="1.2"
          strokeDasharray="4,6"
        />

        {/* Four Major Phase Cardinal Positions */}
        {[
          { angle: Math.PI, name: "LUA NOVA", sub: "Entre Sol e Terra" },
          { angle: 1.5 * Math.PI, name: "QUARTO CRESCENTE", sub: "Ângulo de 90°" },
          { angle: 0, name: "LUA CHEIA", sub: "Oposição ao Sol" },
          { angle: 0.5 * Math.PI, name: "QUARTO MINGUANTE", sub: "Ângulo de 270°" },
        ].map((pt, idx) => {
          const px = earthX + Math.cos(pt.angle) * moonOrbitRadius;
          const py = earthY + Math.sin(pt.angle) * moonOrbitRadius;
          return (
            <g key={idx} opacity={0.55}>
              <circle cx={px} cy={py} r="2.5" fill={ASTRO.cyan} />
              <text
                x={px + (Math.cos(pt.angle) * 26)}
                y={py + (Math.sin(pt.angle) * 16) + 4}
                fill={ASTRO.cyan}
                fontFamily={FONT_MONO}
                fontSize="9"
                textAnchor={Math.cos(pt.angle) < -0.2 ? "end" : Math.cos(pt.angle) > 0.2 ? "start" : "middle"}
                letterSpacing="1"
              >
                {pt.name}
              </text>
            </g>
          );
        })}

        {/* Lunar Orbit Trajectory Arc Traveled */}
        <path
          d={`M ${earthX - moonOrbitRadius} ${earthY} A ${moonOrbitRadius} ${moonOrbitRadius} 0 ${
            (moonAngle - Math.PI) > Math.PI ? 1 : 0
          } 1 ${moonX} ${moonY}`}
          fill="none"
          stroke={ASTRO.cyan}
          strokeWidth="2"
          opacity={0.8}
        />

        {/* Tidal Lock Gravity Laser from Earth to Moon */}
        <line
          x1={earthX}
          y1={earthY}
          x2={moonX}
          y2={moonY}
          stroke={ASTRO.cyan}
          strokeWidth="1.2"
          strokeDasharray="2,4"
        />

        {/* Tidal Locking Label along the beam */}
        <g
          transform={`translate(${(earthX + moonX) / 2}, ${(earthY + moonY) / 2}) rotate(${
            (moonAngle * 180) / Math.PI + 90
          })`}
        >
          <text
            x="0"
            y="-8"
            fill={ASTRO.cyan}
            fontFamily={FONT_MONO}
            fontSize="9"
            textAnchor="middle"
            letterSpacing="1"
          >
            TRAVAMENTO DE MARÉ (1:1)
          </text>
        </g>

        {/* Central Earth */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={earthRadius}
          rotationAngleDeg={earthRotationDeg}
          sunAngleRad={sunAngleRad}
          prefix="s3-earth"
          showAxisDetails={false}
          showLabels={true}
        />

        {/* Moon in Orbit with Synchronous Tidal Lock Indicator */}
        <MoonSVG
          x={moonX}
          y={moonY}
          radius={18}
          earthX={earthX}
          earthY={earthY}
          sunAngleRad={sunAngleRad}
          prefix="s3-moon"
          showTidalBeam={true}
          showLabels={true}
        />
      </svg>

      {/* Dynamic Lunar Phase Auto-fitting HTML Badge (Never truncates!) */}
      <div
        style={{
          position: "absolute",
          left: earthX,
          top: earthY - moonOrbitRadius - 60,
          transform: "translateX(-50%)",
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
          backgroundColor: "rgba(6, 11, 25, 0.88)",
          backdropFilter: "blur(8px)",
          border: `1px solid ${ASTRO.borderBright}`,
          borderRadius: 6,
          padding: "8px 26px",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.5), 0 0 1px rgba(56, 189, 248, 0.3)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: 1.5,
            color: ASTRO.textPrimary,
          }}
        >
          FASE ATUAL: {phaseName.toUpperCase()}
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 10,
            fontWeight: 300,
            color: ASTRO.cyan,
          }}
        >
          Iluminação Aparente: {phasePct}%
        </span>
      </div>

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
          category="SISTEMA BINÁRIO // ETAPA 03"
          title="Translação da Lua & Acoplamento"
          subtitle="Órbita Geocêntrica & Rotação Síncrona"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            A Lua orbita a Terra a uma distância média de <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>384.400 km</strong>, completando uma revolução sideral a cada <strong style={{ color: "#ffffff", fontWeight: 400 }}>27,32 dias</strong> a uma velocidade de 1.022 m/s.
          </p>
          <p style={{ margin: "0 0 14px 0" }}>
            <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>Acoplamento de Maré (Tidal Locking):</strong> O atrito gravitacional exercido pela Terra ao longo de éons desacelerou a rotação da Lua até torná-la perfeitamente síncrona com sua órbita (razão 1:1). Por isso, a Lua gira sobre si mesma no exato mesmo tempo em que dá uma volta na Terra, mantendo a <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>mesma face voltada para nós</strong>.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Conforme a Lua se desloca ao redor da Terra, o ângulo entre a luz solar incidente e a perspectiva terrestre gera as <strong style={{ color: "#ffffff", fontWeight: 400 }}>fases lunares</strong> (ciclo sinódico de 29,53 dias).
          </p>

          {/* Telemetry Metric Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 10,
            }}
          >
            <TelemetryPill label="Distância Média" value="384.400" unit="km" accent={ASTRO.cyan} />
            <TelemetryPill label="Período Sideral" value="27,32" unit="dias" accent="#ffffff" />
            <TelemetryPill label="Acoplamento Gravitacional" value="1 : 1" unit="síncrono" accent={ASTRO.goldBright} />
            <TelemetryPill
              label="Evolução do Mês"
              value={`Dia ${lunarDays}`}
              unit="/ 27,3d"
              accent={ASTRO.cyan}
            />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
