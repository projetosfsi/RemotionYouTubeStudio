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

export const Scene4CompositeDance: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const sunX = 600;
  const sunY = 540;
  const earthRadiusX = 380;
  const earthRadiusY = 320;
  const moonDistance = 34;

  // Progress of current frame
  const currentAngle = (frame * 1.25 * Math.PI) / 180;
  const earthX = sunX + Math.cos(currentAngle) * earthRadiusX;
  const earthY = sunY + Math.sin(currentAngle) * earthRadiusY;

  // Moon orbits ~12.5 times faster than Earth's year
  const moonAngle = frame * 0.28;
  const moonX = earthX + Math.cos(moonAngle) * moonDistance;
  const moonY = earthY + Math.sin(moonAngle) * moonDistance;

  // Calculate angles for lighting
  const earthSunAngle = Math.atan2(sunY - earthY, sunX - earthX);
  const moonSunAngle = Math.atan2(sunY - moonY, sunX - moonX);

  // Generate historical trail of the Moon's composite heliocentric path
  const numTrailPoints = Math.min(frame, 280);
  const moonTrailPath = Array.from({ length: numTrailPoints }, (_, i) => {
    const pastFrame = frame - (numTrailPoints - 1 - i);
    const pastAngle = (pastFrame * 1.25 * Math.PI) / 180;
    const pastEarthX = sunX + Math.cos(pastAngle) * earthRadiusX;
    const pastEarthY = sunY + Math.sin(pastAngle) * earthRadiusY;
    const pastMoonAngle = pastFrame * 0.28;
    const pastMoonX = pastEarthX + Math.cos(pastMoonAngle) * moonDistance;
    const pastMoonY = pastEarthY + Math.sin(pastMoonAngle) * moonDistance;
    return `${i === 0 ? "M" : "L"} ${pastMoonX.toFixed(1)} ${pastMoonY.toFixed(1)}`;
  }).join(" ");

  // Earth's historical trail
  const earthTrailPath = Array.from({ length: numTrailPoints }, (_, i) => {
    const pastFrame = frame - (numTrailPoints - 1 - i);
    const pastAngle = (pastFrame * 1.25 * Math.PI) / 180;
    const pastEarthX = sunX + Math.cos(pastAngle) * earthRadiusX;
    const pastEarthY = sunY + Math.sin(pastAngle) * earthRadiusY;
    return `${i === 0 ? "M" : "L"} ${pastEarthX.toFixed(1)} ${pastEarthY.toFixed(1)}`;
  }).join(" ");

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
          <linearGradient id="moonTrailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
            <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Heliocentric Reference Grid */}
        <g stroke={ASTRO.grid} strokeWidth="0.8">
          <circle cx={sunX} cy={sunY} r={220} fill="none" strokeDasharray="3,8" />
          <circle cx={sunX} cy={sunY} r={earthRadiusX} fill="none" strokeDasharray="2,6" />
        </g>

        {/* Earth Full Projected Orbit (Subtle) */}
        <ellipse
          cx={sunX}
          cy={sunY}
          rx={earthRadiusX}
          ry={earthRadiusY}
          fill="none"
          stroke="rgba(56, 189, 248, 0.2)"
          strokeWidth="1"
          strokeDasharray="4,6"
        />

        {/* Earth Trajectory Trail */}
        {numTrailPoints > 1 && (
          <path
            d={earthTrailPath}
            fill="none"
            stroke={ASTRO.cyanDim}
            strokeWidth="1.6"
            strokeDasharray="3,3"
          />
        )}

        {/* Moon's Sinusoidal Heliocentric Wave Trail */}
        {numTrailPoints > 1 && (
          <path
            d={moonTrailPath}
            fill="none"
            stroke="url(#moonTrailGrad)"
            strokeWidth="1.8"
          />
        )}

        {/* Sun in Center */}
        <SunSVG x={sunX} y={sunY} radius={54} prefix="s4-sun" showLabels={true} />

        {/* Gravitational Link Line between Earth and Moon */}
        <line
          x1={earthX}
          y1={earthY}
          x2={moonX}
          y2={moonY}
          stroke={ASTRO.cyan}
          strokeWidth="1"
          strokeDasharray="2,3"
          opacity={0.8}
        />

        {/* Earth */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={20}
          rotationAngleDeg={frame * 6}
          sunAngleRad={earthSunAngle}
          prefix="s4-earth"
          showAxisDetails={false}
          showLabels={true}
        />

        {/* Moon */}
        <MoonSVG
          x={moonX}
          y={moonY}
          radius={7}
          earthX={earthX}
          earthY={earthY}
          sunAngleRad={moonSunAngle}
          prefix="s4-moon"
          showTidalBeam={false}
          showLabels={true}
        />

        {/* Trail Legend Annotation */}
        <g transform={`translate(${sunX - earthRadiusX + 20}, ${sunY + earthRadiusY - 20})`}>
          <line x1="0" y1="0" x2="30" y2="0" stroke={ASTRO.cyan} strokeWidth="2" />
          <text
            x="38"
            y="4"
            fill={ASTRO.cyan}
            fontFamily={FONT_MONO}
            fontSize="10"
            letterSpacing="1"
          >
            TRAJETÓRIA ONDULADA DA LUA NO ESPAÇO HELIOCÊNTRICO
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
          category="SÍNTESE ASTROFÍSICA // ETAPA 04"
          title="A Dança Cósmica Unificada"
          subtitle="Mecânica Composta Sol-Terra-Lua"
          width={510}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            No referencial do Sol, a órbita da Lua <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>não faz laços ou 'loopings'</strong> para trás. Como a velocidade orbital da Terra (29,8 km/s) é muito superior à da Lua em torno da Terra (1,02 km/s), a Lua descreve uma <strong style={{ color: "#ffffff", fontWeight: 400 }}>curva ondulada sempre convexa/côncava em direção ao Sol</strong>.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            A atração gravitacional do Sol sobre a Lua é cerca de <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>2,2 vezes maior</strong> que a da Terra. Juntos, os três movimentos (a rotação diurna que regula a temperatura, a translação anual que dita as estações e o acoplamento lunar que estabiliza o eixo terrestre) compõem a harmonia da mecânica celeste.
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
            <TelemetryPill label="Massa Solar / Terrestre" value="333.000×" unit="" accent={ASTRO.goldBright} />
            <TelemetryPill label="Massa Terra / Lua" value="81,3×" unit="" accent={ASTRO.cyan} />
            <TelemetryPill label="Atração Sol / Lua" value="2,2×" unit="vs Terra" accent="#ffffff" />
            <TelemetryPill label="Estabilidade Axial" value="Preservada" unit="por marés" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
