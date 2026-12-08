import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO } from "../../solar/theme";
import { DeepSpaceBackground, EarthSVG, ScientificCard, SunSVG, TelemetryPill } from "../../solar/svgComponents";

// Deterministic Trojan asteroid particles around L4 and L5
const TROJANS_L4 = Array.from({ length: 24 }, (_, i) => ({
  dist: 12 + ((i * 17) % 36),
  ang: (i * 137.5 * Math.PI) / 180,
  r: 1.2 + ((i * 7) % 5) * 0.3,
  speed: 0.8 + ((i * 11) % 10) * 0.1,
}));

const TROJANS_L5 = Array.from({ length: 24 }, (_, i) => ({
  dist: 12 + ((i * 19) % 36),
  ang: (i * 137.5 * Math.PI) / 180,
  r: 1.2 + ((i * 9) % 5) * 0.3,
  speed: 0.8 + ((i * 13) % 10) * 0.1,
}));

export const Scene3Trojans: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const sunX = 460;
  const sunY = 540;
  const orbitR = 300;
  const earthX = 760;
  const earthY = 540;

  // L4 (+60°)
  const l4X = sunX + Math.cos(Math.PI / 3) * orbitR;
  const l4Y = sunY - Math.sin(Math.PI / 3) * orbitR;

  // L5 (-60°)
  const l5X = sunX + Math.cos(Math.PI / 3) * orbitR;
  const l5Y = sunY + Math.sin(Math.PI / 3) * orbitR;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <DeepSpaceBackground />

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Orbital Track */}
        <circle cx={sunX} cy={sunY} r={orbitR} fill="none" stroke={ASTRO.cyanDim} strokeWidth="1" strokeDasharray="4,6" />

        {/* 60° Equilateral Triangle Lines to L4 and L5 */}
        <g stroke={ASTRO.goldBright} strokeWidth="1" strokeDasharray="3,4" opacity={0.6}>
          <line x1={sunX} y1={sunY} x2={l4X} y2={l4Y} />
          <line x1={earthX} y1={earthY} x2={l4X} y2={l4Y} />
          <line x1={sunX} y1={sunY} x2={l5X} y2={l5Y} />
          <line x1={earthX} y1={earthY} x2={l5X} y2={l5Y} />
        </g>

        {/* L4 Stability Basin (Coriolis Swirl) */}
        <ellipse cx={l4X} cy={l4Y} rx="45" ry="30" fill="rgba(251, 191, 36, 0.12)" stroke={ASTRO.goldBright} strokeWidth="0.8" strokeDasharray="2,4" />
        <text x={l4X} y={l4Y - 38} fill={ASTRO.goldBright} fontFamily={FONT_MONO} fontSize="11" textAnchor="middle" letterSpacing="1">
          L4: CAMPO GREGO (+60°)
        </text>

        {/* L5 Stability Basin */}
        <ellipse cx={l5X} cy={l5Y} rx="45" ry="30" fill="rgba(251, 191, 36, 0.12)" stroke={ASTRO.goldBright} strokeWidth="0.8" strokeDasharray="2,4" />
        <text x={l5X} y={l5Y + 46} fill={ASTRO.goldBright} fontFamily={FONT_MONO} fontSize="11" textAnchor="middle" letterSpacing="1">
          L5: CAMPO TROIANO (-60°)
        </text>

        {/* Trojan Asteroids in L4 */}
        {TROJANS_L4.map((ast, i) => {
          const currentAng = ast.ang + frame * 0.02 * ast.speed;
          const ax = l4X + Math.cos(currentAng) * ast.dist;
          const ay = l4Y + Math.sin(currentAng) * (ast.dist * 0.65);
          return <circle key={`l4-${i}`} cx={ax} cy={ay} r={ast.r} fill="#f1f5f9" opacity={0.8} />;
        })}

        {/* Trojan Asteroids in L5 */}
        {TROJANS_L5.map((ast, i) => {
          const currentAng = ast.ang + frame * 0.02 * ast.speed;
          const ax = l5X + Math.cos(currentAng) * ast.dist;
          const ay = l5Y + Math.sin(currentAng) * (ast.dist * 0.65);
          return <circle key={`l5-${i}`} cx={ax} cy={ay} r={ast.r} fill="#f1f5f9" opacity={0.8} />;
        })}

        {/* Sun in Center */}
        <SunSVG x={sunX} y={sunY} radius={48} prefix="lag3-sun" showLabels={true} />

        {/* Earth */}
        <EarthSVG
          x={earthX}
          y={earthY}
          radius={22}
          rotationAngleDeg={frame * 5}
          sunAngleRad={Math.PI}
          prefix="lag3-earth"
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
          ESTABILIDADE GIROSCÓPICA: FORÇA DE CORIOLIS ANULA A DISPERSÃO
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
          category="DINÂMICA NÃO-LINEAR // ETAPA 03"
          title="Estabilidade Giroscópica & Troianos"
          subtitle="O Critério de Routh & As Armadilhas Gravitacionais"
          width={500}
        >
          <p style={{ margin: "0 0 14px 0" }}>
            Embora os pontos L4 e L5 sejam máximos locais de potencial efetivo (onde intuitivamente um corpo rolaria para fora), eles são <strong style={{ color: ASTRO.goldBright, fontWeight: 400 }}>estáveis graças à Força de Coriolis</strong>. No referencial girante, qualquer desvio de órbita gera uma deflexão lateral que aprisiona o objeto em uma trajetória fechada ("órbita girino").
          </p>
          <p style={{ margin: "0 0 18px 0" }}>
            O matemático Edward Routh provou que essa estabilidade ocorre quando a razão entre as massas dos dois corpos principais excede <strong style={{ color: "#ffffff", fontWeight: 400 }}>24,96</strong>. Como a razão Sol-Terra é de ~333.000, L4 e L5 atuam como verdadeiros reservatórios cósmicos de asteroides primordiais.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            <TelemetryPill label="Critério de Routh" value="333.000" unit="> 24,96 (estável)" accent={ASTRO.goldBright} />
            <TelemetryPill label="Força Estabilizadora" value="Coriolis" unit="giroscópica" accent={ASTRO.cyan} />
            <TelemetryPill label="Ângulo de Vanguarda" value="+60° / -60°" unit="equilateral" accent="#ffffff" />
            <TelemetryPill label="Exploração Espacial" value="Missão Lucy" unit="NASA / Troianos" accent={ASTRO.cyan} />
          </div>
        </ScientificCard>
      </div>
    </div>
  );
};
