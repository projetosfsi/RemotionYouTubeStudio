import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, ScientificCard, SunSVG, TelemetryPill } from "../../solar/svgComponents";

export const Scene1OrbitStations: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const sunX = 560;
  const sunY = 540;
  const rx = 360;
  const ry = 220;

  // 4 Cardinal Station Coordinates:
  // 0: Solstício de Junho (Left side: Earth at x = sunX - rx, y = sunY, North tilted towards Sun)
  // 1: Equinócio de Setembro (Bottom side: Earth at x = sunX, y = sunY + ry)
  // 2: Solstício de Dezembro (Right side: Earth at x = sunX + rx, y = sunY, South tilted towards Sun)
  // 3: Equinócio de Março (Top side: Earth at x = sunX, y = sunY - ry)
  const stations = [
    { name: "SOLSTÍCIO DE JUNHO", date: "20-21 Jun", angle: Math.PI, desc: "Verão Norte / Inverno Sul" },
    { name: "EQUINÓCIO DE SETEMBRO", date: "22-23 Set", angle: 1.5 * Math.PI, desc: "Outono Norte / Prim. Sul" },
    { name: "SOLSTÍCIO DE DEZEMBRO", date: "21-22 Dez", angle: 0, desc: "Inverno Norte / Verão Sul" },
    { name: "EQUINÓCIO DE MARÇO", date: "20-21 Mar", angle: 0.5 * Math.PI, desc: "Prim. Norte / Outono Sul" },
  ];

  // Moving Earth traveling across the year
  const movingAngle = (frame * 1.2 * Math.PI) / 180;
  const movingX = sunX + Math.cos(movingAngle) * rx;
  const movingY = sunY + Math.sin(movingAngle) * ry;
  const sunAngleRad = Math.atan2(sunY - movingY, sunX - movingX);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Orbital Track */}
        <ellipse cx={sunX} cy={sunY} rx={rx} ry={ry} fill="none" stroke={ASTRO.cyanDim} strokeWidth="1.2" strokeDasharray="4,6" />

        {/* Inertial Axis Direction Arrows (All pointing parallel to the top-right: Polaris!) */}
        {stations.map((st, i) => {
          const sx = sunX + Math.cos(st.angle) * rx;
          const sy = sunY + Math.sin(st.angle) * ry;
          return (
            <g key={i}>
              <line
                x1={sx}
                y1={sy - 40}
                x2={sx + 15}
                y2={sy - 65}
                stroke={ASTRO.goldBright}
                strokeWidth="1.2"
                strokeDasharray="2,3"
              />
              <circle cx={sx} cy={sy} r="3" fill={ASTRO.cyan} />
              <text
                x={sx}
                y={sy + 36}
                fill={ASTRO.cyan}
                fontFamily={FONT_MONO}
                fontSize="9"
                textAnchor="middle"
                letterSpacing="1"
              >
                {st.name}
              </text>
              <text
                x={sx}
                y={sy + 48}
                fill={ASTRO.textMuted}
                fontFamily={FONT_MONO}
                fontSize="8"
                textAnchor="middle"
              >
                {st.date}
              </text>
            </g>
          );
        })}

        {/* Central Sun */}
        <SunSVG x={sunX} y={sunY} radius={52} prefix="sea1-sun" showLabels={true} />

        {/* Moving Earth with constant 23.44° axis pointing in fixed direction */}
        <EarthSVG
          x={movingX}
          y={movingY}
          radius={22}
          axialTiltDeg={23.44}
          rotationAngleDeg={frame * 6}
          sunAngleRad={sunAngleRad}
          prefix="sea1-earth"
          showAxisDetails={true}
          showLabels={false}
        />
      </svg>

      {/* Auto-fitting Banner */}
      <div
        style={{
          position: "absolute",
          left: sunX,
          top: sunY - ry - 60,
          transform: "translateX(-50%)",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "rgba(6, 11, 25, 0.88)",
          border: `1px solid ${ASTRO.borderBright}`,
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
        <span style={{ fontFamily: FONT_MONO, fontSize: 11, color: "#ffffff", letterSpacing: 1.2 }}>
          CONSERVAÇÃO DO MOMENTO ANGULAR: EIXO FIXO NO ESPAÇO INERCIAL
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
          category="CINEMÁTICA ORBITAL // ETAPA 01"
          title="Os 4 Pontos Cardeais"
          subtitle="Solstícios, Equinócios & Eixo Fixo"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            As estações do ano <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>não são causadas pela distância ao Sol</strong>, mas pela inclinação axial de <strong style={{ color: "#ffffff", fontWeight: 400 }}>23,44°</strong>, que permanece apontada para a mesma direção no espaço interestelar (em direção à estrela Polaris).
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Conforme a Terra percorre sua órbita, cada hemisfério alterna entre inclinar-se em direção ao Sol (recebendo radiação direta no verão) e afastar-se do Sol (recebendo luz rasante e dispersa no inverno).
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Obliquidade" value="23,44°" unit="fixa no espaço" accent={ASTRO.goldBright} />
            <TelemetryPill label="Distância no Verão N" value="152,1M" unit="km (Afélio!)" accent="#ffffff" />
            <TelemetryPill label="Ano Trópico" value="365,242" unit="dias solares" accent={ASTRO.cyan} />
            <TelemetryPill label="Precessão dos Equinócios" value="25.772" unit="anos / ciclo" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
