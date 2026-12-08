import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, MoonSVG, ScientificCard, TelemetryPill } from "../../solar/svgComponents";

export const Scene1OrbitalTilt: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const centerX = 560;
  const centerY = 540;
  const orbitRadiusX = 280;
  const orbitRadiusY = 110; // 3D oblique perspective of the ecliptic

  // Lunar orbital plane is tilted by 5.14° relative to the ecliptic
  const tiltDeg = -5.14;

  // Moon travels around its tilted orbital path
  const moonAngle = (frame * 1.2 * Math.PI) / 180;
  const rawX = Math.cos(moonAngle) * orbitRadiusX;
  const rawY = Math.sin(moonAngle) * orbitRadiusY;

  // Rotate point by tiltDeg
  const rad = (tiltDeg * Math.PI) / 180;
  const moonX = centerX + rawX * Math.cos(rad) - rawY * Math.sin(rad);
  const moonY = centerY + rawX * Math.sin(rad) + rawY * Math.cos(rad);

  // Line of Nodes connects rawX = -orbitRadiusX to +orbitRadiusX (where Moon crosses ecliptic)
  const nodeLeftX = centerX - orbitRadiusX;
  const nodeRightX = centerX + orbitRadiusX;

  // Check if Moon is near node (eclipse possible!)
  const distToNode = Math.min(
    Math.abs(moonAngle % Math.PI),
    Math.abs(Math.PI - (moonAngle % Math.PI))
  );
  const isNearNode = distToNode < 0.25;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Ecliptic Reference Plane (Horizontal Grid in Perspective) */}
        <g stroke={ASTRO.grid} strokeWidth="1" strokeDasharray="3,6">
          <ellipse cx={centerX} cy={centerY} rx={orbitRadiusX * 1.15} ry={orbitRadiusY * 1.15} fill="none" />
          <line x1={centerX - orbitRadiusX * 1.3} y1={centerY} x2={centerX + orbitRadiusX * 1.3} y2={centerY} />
        </g>
        <text x={centerX - orbitRadiusX * 1.3} y={centerY - 10} fill={ASTRO.textMuted} fontFamily={FONT_MONO} fontSize="10" letterSpacing="1">
          PLANO DA ECLÍPTICA (ÓRBITA TERRESTRE)
        </text>

        {/* Line of Nodes (Linha dos Nodos) */}
        <line
          x1={nodeLeftX}
          y1={centerY}
          x2={nodeRightX}
          y2={centerY}
          stroke={ASTRO.goldBright}
          strokeWidth="1.5"
          strokeDasharray="4,4"
        />
        {/* Node Points */}
        <circle cx={nodeLeftX} cy={centerY} r="3.5" fill={ASTRO.goldBright} />
        <circle cx={nodeRightX} cy={centerY} r="3.5" fill={ASTRO.goldBright} />
        <text x={nodeLeftX - 12} y={centerY + 16} fill={ASTRO.goldBright} fontFamily={FONT_MONO} fontSize="9" textAnchor="end">
          NODO DESCENDENTE (☋)
        </text>
        <text x={nodeRightX + 12} y={centerY + 16} fill={ASTRO.goldBright} fontFamily={FONT_MONO} fontSize="9">
          NODO ASCENDENTE (☊)
        </text>

        {/* Tilted Lunar Orbital Plane Container */}
        <g transform={`translate(${centerX}, ${centerY}) rotate(${tiltDeg}) translate(${-centerX}, ${-centerY})`}>
          <ellipse
            cx={centerX}
            cy={centerY}
            rx={orbitRadiusX}
            ry={orbitRadiusY}
            fill="none"
            stroke={ASTRO.cyan}
            strokeWidth="1.5"
            strokeDasharray="4,4"
          />
        </g>

        {/* Protractor Angle Arc for 5.14° */}
        <path
          d={`M ${centerX + orbitRadiusX * 0.75} ${centerY} A ${orbitRadiusX * 0.75} ${orbitRadiusX * 0.75} 0 0 0 ${
            centerX + Math.cos(rad) * orbitRadiusX * 0.75
          } ${centerY + Math.sin(rad) * orbitRadiusX * 0.75}`}
          fill="none"
          stroke={ASTRO.goldBright}
          strokeWidth="1.2"
        />
        <text
          x={centerX + orbitRadiusX * 0.78}
          y={centerY - 14}
          fill={ASTRO.goldBright}
          fontFamily={FONT_MONO}
          fontSize="10"
          fontWeight="500"
        >
          INCLINAÇÃO: 5,14°
        </text>

        {/* Central Earth */}
        <EarthSVG
          x={centerX}
          y={centerY}
          radius={38}
          rotationAngleDeg={frame * 5}
          sunAngleRad={Math.PI}
          prefix="ecl1-earth"
          showAxisDetails={true}
          showLabels={true}
        />

        {/* Moon on its Tilted Orbit */}
        <MoonSVG
          x={moonX}
          y={moonY}
          radius={12}
          earthX={centerX}
          earthY={centerY}
          sunAngleRad={Math.PI}
          prefix="ecl1-moon"
          showTidalBeam={true}
          showLabels={true}
        />
      </svg>

      {/* Auto-fitting Node Alignment Banner */}
      <div
        style={{
          position: "absolute",
          left: centerX,
          top: centerY - orbitRadiusY - 60,
          transform: "translateX(-50%)",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: isNearNode ? "rgba(245, 158, 11, 0.2)" : "rgba(6, 11, 25, 0.85)",
          border: `1px solid ${isNearNode ? ASTRO.goldBright : ASTRO.borderDim}`,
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
            backgroundColor: isNearNode ? ASTRO.goldBright : ASTRO.cyan,
            boxShadow: `0 0 10px ${isNearNode ? ASTRO.goldBright : ASTRO.cyan}`,
          }}
        />
        <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#ffffff", letterSpacing: 1.2 }}>
          {isNearNode ? "CONDIÇÃO DE ECLIPSE: ALINHAMENTO NO NODO ATIVO" : "SEM ECLIPSE: LUA FORA DO PLANO DA ECLÍPTICA"}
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
          category="MECÂNICA ORBITAL // ETAPA 01"
          title="A Inclinação de 5,14°"
          subtitle="A Linha dos Nodos & Condições de Eclipse"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            Se a órbita da Lua estivesse no mesmo plano da órbita da Terra (a eclíptica), teríamos dois eclipses todos os meses: um eclipse solar a cada Lua Nova e um eclipse lunar a cada Lua Cheia.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Contudo, o plano orbital lunar é inclinado em <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>5,14° (5° 08')</strong>. Eclipses só podem ocorrer quando a Lua cruza a <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>Linha dos Nodos</strong> exatamente durante a fase de sizígia (alinhamento Sol-Terra-Lua).
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Inclinação Orbital" value="5,14°" unit="rel. eclíptica" accent={ASTRO.goldBright} />
            <TelemetryPill label="Mês Draconítico" value="27,21" unit="dias" accent="#ffffff" />
            <TelemetryPill label="Ciclo de Saros" value="18a 11d" unit="periodicidade" accent={ASTRO.cyan} />
            <TelemetryPill label="Zona de Eclipse" value="±15,5°" unit="do nodo" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
