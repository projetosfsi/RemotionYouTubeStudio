import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../theme";
import {
  DeepSpaceBackground,
  EarthSVG,
  MoonSVG,
  ScientificCard,
  SunSVG,
  TelemetryPill,
} from "../svgComponents";

export const Scene1SunEarthOrbit: React.FC = () => {
  const frame = useCurrentFrame();

  // Entrance animation for cards and elements
  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Orbital parameters
  const sunX = 620;
  const sunY = 540;
  const radiusX = 380;
  const radiusY = 320;

  // Earth's orbit angle around the Sun (complete 1 full lap over 300 frames)
  const earthOrbitAngle = (frame * 1.2 * Math.PI) / 180;
  const earthX = sunX + Math.cos(earthOrbitAngle) * radiusX;
  const earthY = sunY + Math.sin(earthOrbitAngle) * radiusY;

  // Moon's orbit around Earth (approx 13 lunar orbits per year, scaled for clarity)
  const moonOrbitAngle = (frame * 9.6 * Math.PI) / 180;
  const moonDistance = 46;
  const moonX = earthX + Math.cos(moonOrbitAngle) * moonDistance;
  const moonY = earthY + Math.sin(moonOrbitAngle) * moonDistance;

  // Calculate angle from Earth to Sun for day/night illumination
  const earthSunAngle = Math.atan2(sunY - earthY, sunX - earthX);
  const moonSunAngle = Math.atan2(sunY - moonY, sunX - moonX);

  // Velocity vector tangent to the orbit
  const tangentAngle = earthOrbitAngle + Math.PI / 2;
  const vVectorLen = 50;
  const vEndX = earthX + Math.cos(tangentAngle) * vVectorLen;
  const vEndY = earthY + Math.sin(tangentAngle) * vVectorLen;

  // Simulated telemetry: days elapsed and current orbital position
  const daysElapsed = Math.round(interpolate(frame, [0, 300], [0, 365.25]));
  const currentAngleDeg = Math.round((earthOrbitAngle * 180) / Math.PI) % 360;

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

      {/* SVG Canvas for Orbits, Vectors, and Celestial Bodies */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          {/* Arrowhead marker for vectors */}
          <marker
            id="vArrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L8,3 z" fill={ASTRO.cyan} />
          </marker>
          <marker
            id="gArrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L8,3 z" fill={ASTRO.goldBright} />
          </marker>
        </defs>

        {/* Heliocentric Coordinate Rings */}
        <g stroke={ASTRO.grid} strokeWidth="0.8">
          <circle cx={sunX} cy={sunY} r={180} fill="none" strokeDasharray="2,6" />
          <circle cx={sunX} cy={sunY} r={520} fill="none" strokeDasharray="3,8" />
          {/* Degree radial rulers */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={sunX}
              y1={sunY}
              x2={sunX + Math.cos((deg * Math.PI) / 180) * 540}
              y2={sunY + Math.sin((deg * Math.PI) / 180) * 540}
              strokeDasharray="1,12"
              opacity={0.35}
            />
          ))}
        </g>

        {/* Earth's Keplerian Elliptical Orbit Track */}
        <ellipse
          cx={sunX}
          cy={sunY}
          rx={radiusX}
          ry={radiusY}
          fill="none"
          stroke={ASTRO.cyanDim}
          strokeWidth="1.2"
          strokeDasharray="4,6"
        />

        {/* Perihelion & Aphelion Markers */}
        <g fill={ASTRO.textMuted} fontFamily={FONT_MONO} fontSize="9">
          {/* Perihelion (right) */}
          <circle cx={sunX + radiusX} cy={sunY} r="3" fill={ASTRO.cyan} />
          <text x={sunX + radiusX + 12} y={sunY - 6} fill={ASTRO.cyan}>
            PERIÉLIO
          </text>
          <text x={sunX + radiusX + 12} y={sunY + 10} fill={ASTRO.textSecondary}>
            147,1M km (0,983 UA)
          </text>

          {/* Aphelion (left) */}
          <circle cx={sunX - radiusX} cy={sunY} r="3" fill={ASTRO.textMuted} />
          <text x={sunX - radiusX - 12} y={sunY - 6} textAnchor="end" fill={ASTRO.textSecondary}>
            AFÉLIO
          </text>
          <text x={sunX - radiusX - 12} y={sunY + 10} textAnchor="end" fill={ASTRO.textMuted}>
            152,1M km (1,017 UA)
          </text>
        </g>

        {/* Gravitational Vector Arrow: F_g Earth -> Sun */}
        <line
          x1={earthX}
          y1={earthY}
          x2={sunX + (earthX - sunX) * 0.15}
          y2={sunY + (earthY - sunY) * 0.15}
          stroke={ASTRO.goldBright}
          strokeWidth="1.2"
          strokeDasharray="3,3"
          markerEnd="url(#gArrow)"
          opacity={0.7}
        />
        <text
          x={(earthX + sunX) / 2}
          y={(earthY + sunY) / 2 - 8}
          fill={ASTRO.goldBright}
          fontFamily={FONT_MONO}
          fontSize="9"
          textAnchor="middle"
        >
          F_gravitacional
        </text>

        {/* Orbital Velocity Vector Tangent Arrow: v_orb */}
        <line
          x1={earthX}
          y1={earthY}
          x2={vEndX}
          y2={vEndY}
          stroke={ASTRO.cyan}
          strokeWidth="1.8"
          markerEnd="url(#vArrow)"
        />
        <text
          x={vEndX + 8}
          y={vEndY + 4}
          fill={ASTRO.cyan}
          fontFamily={FONT_MONO}
          fontSize="10"
          fontWeight="500"
        >
          v_orb = 29,78 km/s
        </text>

        {/* Trajectory Arc Traveled */}
        <path
          d={`M ${sunX + radiusX} ${sunY} A ${radiusX} ${radiusY} 0 ${
            earthOrbitAngle > Math.PI ? 1 : 0
          } 1 ${earthX} ${earthY}`}
          fill="none"
          stroke={ASTRO.cyan}
          strokeWidth="2.2"
          opacity={0.85}
        />

        {/* Moon's Orbit Track around Earth */}
        <circle
          cx={earthX}
          cy={earthY}
          r={moonDistance}
          fill="none"
          stroke="rgba(203, 213, 225, 0.4)"
          strokeWidth="0.8"
          strokeDasharray="2,3"
        />

        {/* Sun in Center */}
        <SunSVG x={sunX} y={sunY} radius={58} prefix="s1-sun" showLabels={true} />

        {/* Earth in Orbit */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={22}
          rotationAngleDeg={frame * 6}
          sunAngleRad={earthSunAngle}
          prefix="s1-earth"
          showAxisDetails={false}
          showLabels={true}
        />

        {/* Moon in Orbit around Earth */}
        <MoonSVG
          x={moonX}
          y={moonY}
          radius={7}
          earthX={earthX}
          earthY={earthY}
          sunAngleRad={moonSunAngle}
          prefix="s1-moon"
          showTidalBeam={false}
          showLabels={true}
        />
      </svg>

      {/* Scientific Telemetry & Explanatory HUD Card */}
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
          title="Translação da Terra"
          subtitle="Órbita Heliocêntrica & Dinâmica Gravitacional"
          width={490}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            A Terra descreve uma órbita elíptica em torno do Sol, percorrendo aproximadamente{" "}
            <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>940 milhões de km</strong> a cada ciclo anual completo de{" "}
            <strong style={{ color: "#ffffff", fontWeight: 400 }}>365 dias, 5h e 48m</strong> (1 ano sideral).
          </p>
          <p style={{ margin: "0 0 20px 0" }}>
            O equilíbrio perfeito entre a força de atração gravitacional do Sol e a inércia centrífuga mantém o planeta com uma velocidade orbital média de{" "}
            <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>29,78 km/s</strong> (~107.200 km/h).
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
            <TelemetryPill label="Velocidade Orbital" value="29,78" unit="km/s" accent={ASTRO.cyan} />
            <TelemetryPill label="Período Orbital" value="365,25" unit="dias" accent="#ffffff" />
            <TelemetryPill label="Distância Média (1 UA)" value="149,6" unit="M km" accent={ASTRO.goldBright} />
            <TelemetryPill
              label="Posição Atual / Ciclo"
              value={`${currentAngleDeg}°`}
              unit={`dia ${daysElapsed}`}
              accent={ASTRO.cyan}
            />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
