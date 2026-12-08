import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, MoonSVG, ScientificCard, SunSVG, TelemetryPill } from "../../solar/svgComponents";

export const Scene2ShadowCones: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Toggle between Solar Eclipse (first half) and Lunar Eclipse (second half)
  const isSolar = frame < 150;

  // Geometry coordinates
  const sunX = 140;
  const sunY = 540;
  const sunRadius = 60;

  // For Solar Eclipse: Moon is at 460, Earth at 780
  // For Lunar Eclipse: Earth is at 520, Moon at 820
  const body1X = isSolar ? 480 : 540; // Moon if solar, Earth if lunar
  const body1Y = 540;
  const body1Radius = isSolar ? 15 : 44;

  const body2X = isSolar ? 800 : 840; // Earth if solar, Moon if lunar
  const body2Y = 540;
  const body2Radius = isSolar ? 44 : 15;

  // Umbra cone apex calculation
  // Tangent lines from Sun rim to Body 1 rim
  // Slope m = (body1Radius - sunRadius) / (body1X - sunX)
  const coneApexX = sunX + (sunRadius / (sunRadius - body1Radius)) * (body1X - sunX);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        <defs>
          <linearGradient id="eclPenumbra" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#020409" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#020409" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="eclUmbra" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Converging/Diverging Solar Rays representing Penumbra */}
        <polygon
          points={`
            ${sunX},${sunY - sunRadius}
            ${body1X},${body1Y + body1Radius}
            ${body2X + 160},${body1Y + body1Radius * 4}
            ${body2X + 160},${body1Y - body1Radius * 4}
            ${body1X},${body1Y - body1Radius}
            ${sunX},${sunY + sunRadius}
          `}
          fill="url(#eclPenumbra)"
        />

        {/* Umbra Cone of Total Darkness */}
        <polygon
          points={`
            ${body1X},${body1Y - body1Radius}
            ${body1X},${body1Y + body1Radius}
            ${Math.min(coneApexX, body2X + 60)},${body1Y}
          `}
          fill="url(#eclUmbra)"
          stroke="rgba(56, 189, 248, 0.3)"
          strokeWidth="0.8"
        />

        {/* Direct Ray Tangent Lines */}
        <g stroke={ASTRO.goldBright} strokeWidth="0.8" opacity={0.4} strokeDasharray="4,6">
          <line x1={sunX} y1={sunY - sunRadius} x2={body1X} y2={body1Y - body1Radius} />
          <line x1={sunX} y1={sunY + sunRadius} x2={body1X} y2={body1Y + body1Radius} />
          <line x1={sunX} y1={sunY - sunRadius} x2={body1X} y2={body1Y + body1Radius} />
          <line x1={sunX} y1={sunY + sunRadius} x2={body1X} y2={body1Y - body1Radius} />
        </g>

        {/* Callout Labels on Shadow Zones */}
        <g transform={`translate(${(body1X + body2X) / 2}, ${body1Y - 70})`} textAnchor="middle">
          <text fill={ASTRO.cyan} fontFamily={FONT_MONO} fontSize="11" letterSpacing="1.5">
            CONE DE UMBRA (TOTALIDADE)
          </text>
          <text y="14" fill={ASTRO.textMuted} fontFamily={FONT_MONO} fontSize="9">
            CONE DE PENUMBRA (PARCIALIDADE)
          </text>
        </g>

        {/* Sun on the left */}
        <SunSVG x={sunX} y={sunY} radius={sunRadius} prefix="ecl2-sun" showLabels={true} />

        {/* Intermediate Body (Moon in Solar, Earth in Lunar) */}
        {isSolar ? (
          <MoonSVG
            x={body1X}
            y={body1Y}
            radius={body1Radius}
            earthX={body2X}
            earthY={body2Y}
            sunAngleRad={0}
            prefix="ecl2-moon-mid"
            showTidalBeam={false}
            showLabels={true}
          />
        ) : (
          <EarthSVG
            x={body1X}
            y={body1Y}
            radius={body1Radius}
            rotationAngleDeg={frame * 5}
            sunAngleRad={0}
            prefix="ecl2-earth-mid"
            showAxisDetails={false}
            showLabels={true}
          />
        )}

        {/* Target Body (Earth in Solar, Moon in Lunar) */}
        {isSolar ? (
          <g>
            <EarthSVG
              x={body2X}
              y={body2Y}
              radius={body2Radius}
              rotationAngleDeg={frame * 4}
              sunAngleRad={0}
              prefix="ecl2-earth-target"
              showAxisDetails={false}
              showLabels={true}
            />
            {/* Umbra shadow spot hitting Earth's surface */}
            <circle cx={body2X - body2Radius} cy={body2Y} r="5" fill="#000000" stroke={ASTRO.cyan} strokeWidth="1" />
          </g>
        ) : (
          <MoonSVG
            x={body2X}
            y={body2Y}
            radius={body2Radius}
            earthX={body1X}
            earthY={body1Y}
            sunAngleRad={0}
            prefix="ecl2-moon-target"
            showTidalBeam={false}
            showLabels={true}
          />
        )}
      </svg>

      {/* Auto-fitting Banner for Mode */}
      <div
        style={{
          position: "absolute",
          left: (body1X + body2X) / 2,
          top: body1Y - 140,
          transform: "translateX(-50%)",
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: "rgba(6, 11, 25, 0.9)",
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
            backgroundColor: isSolar ? ASTRO.goldBright : "#ef4444",
            boxShadow: `0 0 10px ${isSolar ? ASTRO.goldBright : "#ef4444"}`,
          }}
        />
        <span style={{ fontFamily: FONT_MONO, fontSize: 12, color: "#ffffff", letterSpacing: 1.5 }}>
          {isSolar ? "SIMULAÇÃO: ECLIPSE SOLAR TOTAL" : "SIMULAÇÃO: ECLIPSE LUNAR (LUA DE SANGUE)"}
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
          category="ÓPTICA CELESTE // ETAPA 02"
          title="Geometria das Sombras"
          subtitle="Umbra, Penumbra & Refração Atmosférica"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            A projeção da luz solar através de corpos opacos cria zonas ópticas distintas: a <strong style={{ color: "#ffffff", fontWeight: 400 }}>Umbra</strong> (escuridão total onde o disco solar é 100% ocultado) e a <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>Penumbra</strong> (escuridão parcial).
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Durante um eclipse lunar total, a atmosfera da Terra refrata e filtra os comprimentos de onda curtos da luz solar (espalhamento de Rayleigh), desviando apenas a luz avermelhada para a umbra e tingindo a Lua de cobre ("Lua de Sangue").
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Largura da Umbra" value="~160-270" unit="km (na Terra)" accent={ASTRO.cyan} />
            <TelemetryPill label="Totalidade Máx." value="7m 32s" unit="solar" accent={ASTRO.goldBright} />
            <TelemetryPill label="Velocidade da Sombra" value="1.700-8.000" unit="km/h" accent="#ffffff" />
            <TelemetryPill label="Filtro Atmosférico" value="Rayleigh" unit="refração" accent="#ef4444" />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
