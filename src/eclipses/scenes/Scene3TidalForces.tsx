import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, MoonSVG, ScientificCard, TelemetryPill } from "../../solar/svgComponents";

export const Scene3TidalForces: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const earthX = 580;
  const earthY = 540;
  const earthRadius = 55;

  // Toggle between Sizígia (Marés Vivas: 0 to 150) and Quadratura (Marés Mortas: 150 to 300)
  const isSyzygy = frame < 150;

  // Moon Position:
  // In Syzygy: aligned horizontally to the right (x = 880, y = 540)
  // In Quadrature: at 90° above Earth (x = 580, y = 240)
  const moonX = isSyzygy ? 880 : 580;
  const moonY = isSyzygy ? 540 : 250;

  // Ocean Tidal Bulge Radii:
  // Syzygy: High elongation horizontally (rx = 78, ry = 48)
  // Quadrature: Milder elongation vertically towards Moon (rx = 56, ry = 64)
  const bulgeRx = isSyzygy ? 76 : 56;
  const bulgeRy = isSyzygy ? 48 : 66;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Solar Gravitational Direction Arrow from Left */}
        <g stroke={ASTRO.goldBright} opacity={0.6} strokeWidth="1.2">
          <line x1="80" y1="540" x2="380" y2="540" strokeDasharray="4,6" />
          <polygon points="380,540 370,535 370,545" fill={ASTRO.goldBright} />
          <text x="100" y="525" fill={ASTRO.goldBright} fontFamily={FONT_MONO} fontSize="10" letterSpacing="1.5">
            ATRAÇÃO GRAVITACIONAL SOLAR (32%)
          </text>
        </g>

        {/* Lunar Gravitational Vector Arrow towards Moon */}
        <g stroke={ASTRO.cyan} opacity={0.8} strokeWidth="1.5">
          <line
            x1={earthX}
            y1={earthY}
            x2={earthX + (moonX - earthX) * 0.7}
            y2={earthY + (moonY - earthY) * 0.7}
            strokeDasharray="3,4"
          />
          <text
            x={earthX + (moonX - earthX) * 0.4}
            y={earthY + (moonY - earthY) * 0.4 - 10}
            fill={ASTRO.cyan}
            fontFamily={FONT_MONO}
            fontSize="10"
            letterSpacing="1"
            textAnchor="middle"
          >
            ATRAÇÃO LUNAR PREDOMINANTE (68%)
          </text>
        </g>

        {/* Oceanic Tidal Bulge Envelope (Bojo Elíptico de Maré) */}
        <ellipse
          cx={earthX}
          cy={earthY}
          rx={bulgeRx}
          ry={bulgeRy}
          fill="rgba(56, 189, 248, 0.22)"
          stroke={ASTRO.cyan}
          strokeWidth="1.8"
          strokeDasharray="4,3"
        />

        {/* High Tide Markers on Bulge */}
        {isSyzygy ? (
          <g fontFamily={FONT_MONO} fontSize="9" fill={ASTRO.cyan} textAnchor="middle">
            <circle cx={earthX + bulgeRx} cy={earthY} r="3" fill={ASTRO.cyan} />
            <text x={earthX + bulgeRx + 35} y={earthY + 3}>
              MARÉ ALTA
            </text>
            <circle cx={earthX - bulgeRx} cy={earthY} r="3" fill={ASTRO.cyan} />
            <text x={earthX - bulgeRx - 35} y={earthY + 3}>
              MARÉ ALTA
            </text>
            <circle cx={earthX} cy={earthY - bulgeRy} r="3" fill={ASTRO.textMuted} />
            <text x={earthX} y={earthY - bulgeRy - 10} fill={ASTRO.textMuted}>
              MARÉ BAIXA
            </text>
          </g>
        ) : (
          <g fontFamily={FONT_MONO} fontSize="9" fill={ASTRO.cyan} textAnchor="middle">
            <circle cx={earthX} cy={earthY - bulgeRy} r="3" fill={ASTRO.cyan} />
            <text x={earthX} y={earthY - bulgeRy - 10}>
              MARÉ MODERADA
            </text>
          </g>
        )}

        {/* Earth in Center */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={earthRadius}
          rotationAngleDeg={frame * 5}
          sunAngleRad={Math.PI}
          prefix="ecl3-earth"
          showAxisDetails={false}
          showLabels={true}
        />

        {/* Moon */}
        <MoonSVG
          x={moonX}
          y={moonY}
          radius={18}
          earthX={earthX}
          earthY={earthY}
          sunAngleRad={Math.PI}
          prefix="ecl3-moon"
          showTidalBeam={true}
          showLabels={true}
        />
      </svg>

      {/* Auto-fitting Banner */}
      <div
        style={{
          position: "absolute",
          left: earthX,
          top: earthY - 140,
          transform: "translateX(-50%)",
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: "rgba(6, 11, 25, 0.9)",
          border: `1px solid ${isSyzygy ? ASTRO.cyan : ASTRO.goldBright}`,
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
            backgroundColor: isSyzygy ? ASTRO.cyan : ASTRO.goldBright,
            boxShadow: `0 0 10px ${isSyzygy ? ASTRO.cyan : ASTRO.goldBright}`,
          }}
        />
        <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#ffffff", letterSpacing: 1.5 }}>
          {isSyzygy ? "ESTADO: MARÉS VIVAS (SIZÍGIA - VETORES ALINHADOS)" : "ESTADO: MARÉS MORTAS (QUADRATURA - 90°)"}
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
          category="DINÂMICA OCEANOGRÁFICA // ETAPA 03"
          title="As Forças de Maré"
          subtitle="Gravidade Diferencial & Ressonância Oceânica"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            A maré não decorre da atração gravitacional total, mas da <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>força diferencial de maré</strong> ($\propto M / R^3$), que varia com o inverso do cubo da distância. Por isso, a Lua exerce mais que o dobro (~68%) da força de maré gerada pelo Sol (~32%).
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Quando Sol, Terra e Lua se alinham (<strong style={{ color: "#ffffff", fontWeight: 400 }}>Sizígia</strong>), as forças somam-se, gerando marés vivas com amplitudes extremas. Na <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>Quadratura</strong> (ângulos retos), as atrações competem e produzem marés mortas com amplitude mínima.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Influência Lunar" value="68%" unit="dominante" accent={ASTRO.cyan} />
            <TelemetryPill label="Influência Solar" value="32%" unit="secundária" accent={ASTRO.goldBright} />
            <TelemetryPill label="Período Semidiurno" value="12h 25m" unit="entre picos" accent="#ffffff" />
            <TelemetryPill label="Desaceleração da Terra" value="+2,3 ms" unit="/ século (maré)" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
