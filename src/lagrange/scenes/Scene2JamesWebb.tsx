import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, ScientificCard, TelemetryPill } from "../../solar/svgComponents";

export const Scene2JamesWebb: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const earthX = 260;
  const earthY = 540;
  const l2X = 620;
  const l2Y = 540;

  // JWST Halo Orbit around L2
  const haloRx = 65;
  const haloRy = 115;
  const haloAngle = (frame * 1.5 * Math.PI) / 180;
  const jwstX = l2X + Math.cos(haloAngle) * haloRx;
  const jwstY = l2Y + Math.sin(haloAngle) * haloRy;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Distance Line from Earth to L2 */}
        <line x1={earthX} y1={earthY} x2={l2X} y2={l2Y} stroke={ASTRO.cyanDim} strokeWidth="1" strokeDasharray="3,4" />
        <text x={(earthX + l2X) / 2} y={earthY - 10} fill={ASTRO.cyan} fontFamily={FONT_MONO} fontSize="10" textAnchor="middle" letterSpacing="1">
          DISTÂNCIA TERRA-L2: 1.500.000 KM (0,01 UA)
        </text>

        {/* Halo Orbit Path around Virtual Point L2 */}
        <ellipse cx={l2X} cy={l2Y} rx={haloRx} ry={haloRy} fill="none" stroke={ASTRO.goldBright} strokeWidth="1.5" strokeDasharray="4,4" />

        {/* L2 Central Reticle */}
        <circle cx={l2X} cy={l2Y} r="4" fill="none" stroke={ASTRO.goldBright} strokeWidth="1" />
        <line x1={l2X - 10} y1={l2Y} x2={l2X + 10} y2={l2Y} stroke={ASTRO.goldBright} strokeWidth="0.8" />
        <line x1={l2X} y1={l2Y - 10} x2={l2X} y2={l2Y + 10} stroke={ASTRO.goldBright} strokeWidth="0.8" />
        <text x={l2X} y={l2Y + 22} fill={ASTRO.goldBright} fontFamily={FONT_MONO} fontSize="9" textAnchor="middle" letterSpacing="1">
          PONTO VIRTUAL L2
        </text>

        {/* Earth on the left */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={42}
          rotationAngleDeg={frame * 5}
          sunAngleRad={Math.PI} // Sun is further left
          prefix="lag2-earth"
          showAxisDetails={false}
          showLabels={true}
        />

        {/* Vector SVG Model of the James Webb Space Telescope (JWST) */}
        <g transform={`translate(${jwstX}, ${jwstY})`}>
          {/* 5-Layer Sunshield (Facing Left towards Sun and Earth) */}
          <polygon
            points="-18,-24 4,-12 4,12 -18,24 -8,0"
            fill="#e2e8f0"
            stroke={ASTRO.goldBright}
            strokeWidth="1.2"
          />
          {/* Primary Hexagonal Golden Mirror (Facing Right towards Deep Cold Space) */}
          <polygon
            points="6,-10 14,-10 18,0 14,10 6,10 2,0"
            fill={ASTRO.goldBright}
            stroke="#ffffff"
            strokeWidth="0.8"
          />
          {/* Secondary Mirror Struts */}
          <line x1="14" y1="0" x2="26" y2="0" stroke={ASTRO.cyan} strokeWidth="1" />
          <circle cx="26" cy="0" r="2" fill="#ffffff" />

          {/* Telemetry Label on Telescope */}
          <text x="32" y="4" fill="#ffffff" fontFamily={FONT_MONO} fontSize="9" letterSpacing="1">
            JWST
          </text>
        </g>
      </svg>

      {/* Auto-fitting Banner */}
      <div
        style={{
          position: "absolute",
          left: l2X,
          top: l2Y - haloRy - 50,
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
          ÓRBITA DE HALO DE LISSAJOUS: RAIO DE ~800.000 KM AO REDOR DE L2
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
          category="ASTRODINÂMICA APLICADA // ETAPA 02"
          title="O Telescópio James Webb em L2"
          subtitle="Órbitas de Halo & Blindagem Térmica Extrema"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            O ponto L2 é uma posição ideal: ao posicionar-se 1,5 milhão de km atrás da Terra, o Sol e a Terra permanecem sempre na mesma direção relativa. Isso permite que um único <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>escudo de 5 camadas de Kapton</strong> bloqueie a luz e o calor de ambos simultaneamente.
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            Como L2 é um ponto de sela gravitacionalmente instável, o telescópio executa uma <strong style={{ color: ASTRO.cyan, fontWeight: 400 }}>órbita de halo tridimensional</strong> com raio de 800.000 km, utilizando pequenas queimas de propelente para manutenção de órbita (station-keeping) sem jamais entrar na sombra da Terra.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Lado Quente (Escudo)" value="+85°C" unit="voltado p/ Sol/Terra" accent={ASTRO.goldBright} />
            <TelemetryPill label="Lado Frio (Espelho)" value="-233°C" unit="40 Kelvin (criogênico)" accent={ASTRO.cyan} />
            <TelemetryPill label="Período de Halo" value="~6 meses" unit="por revolução" accent="#ffffff" />
            <TelemetryPill label="Consumo Propelente" value="2-3 m/s" unit="/ ano (delta-V)" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
