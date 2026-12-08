import React from "react";
import { useCurrentFrame } from "remotion";
import { ASTRO, FONT_MONO, FONT_SANS } from "./theme";

// Deterministic star generator for the cosmic background
const STARS = Array.from({ length: 90 }, (_, i) => {
  const x = (i * 137.5) % 1920;
  const y = (i * 83.3) % 1080;
  const r = 0.6 + ((i * 17) % 10) * 0.16;
  const opacity = 0.25 + ((i * 31) % 10) * 0.07;
  const speed = 0.5 + ((i * 11) % 10) * 0.1;
  return { x, y, r, opacity, speed };
});

export const DeepSpaceBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <svg
      width="1920"
      height="1080"
      viewBox="0 0 1920 1080"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: ASTRO.bg,
        pointerEvents: "none",
      }}
    >
      <defs>
        <radialGradient id="spaceNebulaGlobal" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#0a142e" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#030712" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#020409" stopOpacity="1" />
        </radialGradient>

        <pattern id="astrometricGridGlobal" width="120" height="120" patternUnits="userSpaceOnUse">
          <path
            d="M 120 0 L 0 0 0 120"
            fill="none"
            stroke={ASTRO.grid}
            strokeWidth="0.8"
            strokeDasharray="2,6"
          />
          <circle cx="0" cy="0" r="1.5" fill={ASTRO.gridActive} />
        </pattern>
      </defs>

      {/* Deep celestial gradient */}
      <rect width="1920" height="1080" fill="url(#spaceNebulaGlobal)" />

      {/* Scientific Astrometric Grid */}
      <rect width="1920" height="1080" fill="url(#astrometricGridGlobal)" />

      {/* Coordinate Crosshairs and Celestial Markers */}
      <g stroke={ASTRO.gridActive} strokeWidth="0.75" opacity={0.6}>
        <line x1="960" y1="40" x2="960" y2="1040" strokeDasharray="4,8" />
        <line x1="80" y1="540" x2="1840" y2="540" strokeDasharray="4,8" />
        <circle cx="960" cy="540" r="320" fill="none" strokeDasharray="2,10" />
        <circle cx="960" cy="540" r="500" fill="none" strokeDasharray="3,15" />
      </g>

      {/* Deterministic twinkling stars */}
      {STARS.map((s, idx) => {
        const twinkle = Math.sin((frame * s.speed + idx * 20) * 0.05);
        const currentOpacity = Math.max(0.1, s.opacity + twinkle * 0.2);
        return (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#e2e8f0"
            opacity={currentOpacity}
          />
        );
      })}

      {/* Corner Astrometric Marks */}
      <g stroke={ASTRO.cyanDim} strokeWidth="1" fill="none" opacity={0.7}>
        <path d="M 40 60 L 40 40 L 60 40" />
        <path d="M 1880 60 L 1880 40 L 1860 40" />
        <path d="M 40 1020 L 40 1040 L 60 1040" />
        <path d="M 1880 1020 L 1880 1040 L 1860 1040" />
      </g>
    </svg>
  );
};

// Sun Component with coronal glow, flare arcs, spectral data and bulletproof fallback fills
export const SunSVG: React.FC<{
  x: number;
  y: number;
  radius?: number;
  prefix?: string;
  showLabels?: boolean;
}> = ({ x, y, radius = 54, prefix = "sun", showLabels = true }) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.08) * 2.5;
  const rot1 = (frame * 0.4) % 360;
  const rot2 = (-frame * 0.25) % 360;

  const coronaId = `${prefix}-sunCorona`;
  const coreId = `${prefix}-sunCore`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <radialGradient id={coronaId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="1" />
          <stop offset="30%" stopColor="#fbbf24" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={coreId} cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor="#fef08a" />
          <stop offset="70%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
      </defs>

      {/* Solid warm solar glow fallbacks */}
      <circle r={radius * 2.2 + pulse} fill="#f59e0b" opacity={0.2} />
      <circle r={radius * 1.5} fill="#fbbf24" opacity={0.35} />

      {/* Broad Outer Coronal Glow with gradient */}
      <circle
        r={radius * 2.4 + pulse}
        fill={`url(#${coronaId})`}
        opacity={0.85}
      />

      {/* Corona filament rays */}
      <g transform={`rotate(${rot1})`} stroke={ASTRO.goldBright} opacity={0.4} strokeWidth="0.8">
        {Array.from({ length: 16 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            y1={-radius * 1.15}
            x2="0"
            y2={-radius * 1.6 - ((i % 3) * 6)}
            transform={`rotate(${i * 22.5})`}
            strokeDasharray="2,4"
          />
        ))}
      </g>

      {/* Secondary Coronal Ring */}
      <g transform={`rotate(${rot2})`} stroke={ASTRO.gold} opacity={0.3} strokeWidth="1">
        <circle r={radius * 1.3} fill="none" strokeDasharray="8,12" />
        <circle r={radius * 1.7} fill="none" strokeDasharray="4,16" />
      </g>

      {/* Solid vibrant core base disc (GUARANTEES Sun is never black!) */}
      <circle r={radius} fill="#fbbf24" />

      {/* Sun Primary Core Disc with dynamic gradient */}
      <circle r={radius} fill={`url(#${coreId})`} />

      {/* Solar Prominence Flare Arches */}
      <path
        d={`M ${-radius * 0.8} ${-radius * 0.3} Q ${-radius * 1.25} ${-radius * 0.9} ${-radius * 0.5} ${-radius * 0.9}`}
        fill="none"
        stroke={ASTRO.goldBright}
        strokeWidth="1.4"
        opacity={0.7 + Math.sin(frame * 0.1) * 0.3}
      />
      <path
        d={`M ${radius * 0.6} ${radius * 0.4} Q ${radius * 1.3} ${radius * 0.8} ${radius * 0.8} ${radius * 0.9}`}
        fill="none"
        stroke={ASTRO.goldBright}
        strokeWidth="1.4"
        opacity={0.6 + Math.cos(frame * 0.12) * 0.3}
      />

      {/* Solar Label & Telemetry */}
      {showLabels && (
        <g transform={`translate(0, ${radius + 26})`} textAnchor="middle">
          <text
            fill={ASTRO.goldBright}
            fontFamily={FONT_MONO}
            fontSize="11"
            fontWeight="400"
            letterSpacing="2"
          >
            SOL [G2V]
          </text>
          <text
            y="14"
            fill={ASTRO.textMuted}
            fontFamily={FONT_SANS}
            fontSize="10"
            fontWeight="300"
            letterSpacing="0.8"
          >
            M ≈ 1,989 × 10³⁰ kg | T ≈ 5.778 K
          </text>
        </g>
      )}
    </g>
  );
};

// Continental feature anchors for 3D orthographic globe simulation
interface ContinentDef {
  name: string;
  lngBaseDeg: number;
  latDeg: number;
  width: number;
  height: number;
  shape: "northAmerica" | "southAmerica" | "eurasia" | "africa" | "oceania";
}

const CONTINENTS: ContinentDef[] = [
  { name: "América do Norte", lngBaseDeg: 280, latDeg: 35, width: 0.55, height: 0.4, shape: "northAmerica" },
  { name: "América do Sul", lngBaseDeg: 310, latDeg: -18, width: 0.4, height: 0.55, shape: "southAmerica" },
  { name: "Europa & Ásia", lngBaseDeg: 80, latDeg: 38, width: 0.8, height: 0.45, shape: "eurasia" },
  { name: "África", lngBaseDeg: 30, latDeg: 2, width: 0.45, height: 0.55, shape: "africa" },
  { name: "Oceania", lngBaseDeg: 140, latDeg: -25, width: 0.35, height: 0.3, shape: "oceania" },
];

// Earth Vector Component with axial tilt (23.44°), TRUE 3D orthographic spherical rotation,
// solid fallback ocean fill, atmospheric glow and bulletproof day/night terminator.
export const EarthSVG: React.FC<{
  x: number;
  y: number;
  radius?: number;
  axialTiltDeg?: number; // Default 23.44°
  rotationAngleDeg?: number; // Spin around its own axis
  sunAngleRad?: number; // Direction to sun for day/night terminator
  prefix?: string;
  showAxisDetails?: boolean;
  showLabels?: boolean;
}> = ({
  x,
  y,
  radius = 26,
  axialTiltDeg = 23.44,
  rotationAngleDeg = 0,
  sunAngleRad = 0,
  prefix = "earth",
  showAxisDetails = true,
  showLabels = true,
}) => {
  const clipId = `${prefix}-globeClip`;
  const oceanGradId = `${prefix}-oceanGrad`;
  const atmoGradId = `${prefix}-atmoGrad`;

  // Dynamic meridian angles around the 360° sphere
  const meridianAngles = [0, 60, 120, 180, 240, 300];

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        {/* Globe Circular Clip Path */}
        <clipPath id={clipId}>
          <circle r={radius} />
        </clipPath>

        {/* Ocean Surface Gradient */}
        <radialGradient id={oceanGradId} cx="40%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>

        {/* Atmospheric Glow Gradient */}
        <radialGradient id={atmoGradId} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#1e3a8a" stopOpacity="0.8" />
          <stop offset="90%" stopColor="#38bdf8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric Halo (Glow) */}
      <circle r={radius * 1.3} fill={`url(#${atmoGradId})`} />
      <circle r={radius * 1.15} fill="none" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" />

      {/* SOLID OCEAN BASE (Guarantees Earth is NEVER hollow or black!) */}
      <circle r={radius} fill="#1d4ed8" />

      {/* Ocean Core Globe with Gradient Overlay */}
      <circle r={radius} fill={`url(#${oceanGradId})`} opacity={0.92} />

      {/* Tilted Globe Container (23.44° Axis) with Orthographic 3D Continents and Grid */}
      <g
        transform={`rotate(${axialTiltDeg})`}
        clipPath={`url(#${clipId})`}
      >
        {/* Latitude Parallels (Stationary relative to axis) */}
        {[-0.65, -0.35, 0, 0.35, 0.65].map((latFrac, i) => {
          const latY = latFrac * radius;
          const latRadiusX = Math.sqrt(Math.max(0, radius * radius - latY * latY));
          return (
            <ellipse
              key={i}
              cx="0"
              cy={latY}
              rx={latRadiusX}
              ry={latRadiusX * 0.22}
              fill="none"
              stroke={latFrac === 0 ? "rgba(56, 189, 248, 0.45)" : "rgba(255, 255, 255, 0.16)"}
              strokeWidth={latFrac === 0 ? 0.9 : 0.5}
              strokeDasharray={latFrac === 0 ? undefined : "2,3"}
            />
          );
        })}

        {/* 3D Rotating Meridians: dynamically bow according to their spherical longitude */}
        {meridianAngles.map((baseDeg, idx) => {
          const currentDeg = ((baseDeg + rotationAngleDeg) % 360 + 360) % 360;
          const rad = (currentDeg * Math.PI) / 180;
          const cosLng = Math.cos(rad);
          const sinLng = Math.sin(rad);

          // Only render meridians on the front-facing hemisphere
          if (cosLng < -0.05) return null;

          const bowX = radius * sinLng * 1.25;
          const opacity = Math.max(0.1, cosLng * 0.4);

          return (
            <path
              key={`meridian-${idx}`}
              d={`M 0 ${-radius * 0.98} Q ${bowX} 0 0 ${radius * 0.98}`}
              fill="none"
              stroke="rgba(56, 189, 248, 0.7)"
              strokeWidth="0.65"
              opacity={opacity}
            />
          );
        })}

        {/* 3D Rotating Continents: projected orthographically with realistic spherical foreshortening */}
        {CONTINENTS.map((cont, idx) => {
          const currentDeg = ((cont.lngBaseDeg + rotationAngleDeg) % 360 + 360) % 360;
          const rad = (currentDeg * Math.PI) / 180;
          const latRad = (cont.latDeg * Math.PI) / 180;
          const cosLng = Math.cos(rad);
          const sinLng = Math.sin(rad);

          // Backside occlusion test (behind the sphere)
          if (cosLng < -0.2) return null;

          // Orthographic 3D projection
          const posX = radius * sinLng * Math.cos(latRad) * 0.88;
          const posY = -radius * Math.sin(latRad) * 0.9;
          const scaleX = Math.max(0.12, cosLng);
          const opacity = Math.min(1, Math.max(0, cosLng + 0.25));

          const w = cont.width * radius;
          const h = cont.height * radius;

          return (
            <g
              key={`cont-${idx}`}
              transform={`translate(${posX}, ${posY}) scale(${scaleX}, 1)`}
              opacity={opacity}
            >
              {cont.shape === "northAmerica" && (
                <path
                  d={`M ${-w * 0.6} ${-h * 0.5} Q ${w * 0.2} ${-h * 0.8} ${w * 0.6} ${-h * 0.3} Q ${w * 0.4} ${h * 0.2} ${-w * 0.1} ${h * 0.6} Q ${-w * 0.5} ${h * 0.1} ${-w * 0.6} ${-h * 0.5} Z`}
                  fill={ASTRO.earthLand}
                />
              )}
              {cont.shape === "southAmerica" && (
                <path
                  d={`M ${-w * 0.5} ${-h * 0.5} Q ${w * 0.5} ${-h * 0.3} ${w * 0.2} ${h * 0.2} Q ${-w * 0.1} ${h * 0.7} ${-w * 0.4} ${h * 0.2} Z`}
                  fill={ASTRO.earthLand}
                />
              )}
              {cont.shape === "eurasia" && (
                <path
                  d={`M ${-w * 0.7} ${-h * 0.4} Q 0 ${-h * 0.7} ${w * 0.7} ${-h * 0.3} Q ${w * 0.8} ${h * 0.3} ${w * 0.3} ${h * 0.6} Q ${-w * 0.2} ${h * 0.4} ${-w * 0.7} ${h * 0.1} Z`}
                  fill={ASTRO.earthLand}
                />
              )}
              {cont.shape === "africa" && (
                <path
                  d={`M ${-w * 0.5} ${-h * 0.5} Q ${w * 0.4} ${-h * 0.6} ${w * 0.5} ${-h * 0.1} Q ${w * 0.2} ${h * 0.7} ${-w * 0.3} ${h * 0.3} Q ${-w * 0.6} 0 ${-w * 0.5} ${-h * 0.5} Z`}
                  fill={ASTRO.earthLand}
                />
              )}
              {cont.shape === "oceania" && (
                <ellipse cx="0" cy="0" rx={w * 0.5} ry={h * 0.4} fill={ASTRO.earthLand} />
              )}
            </g>
          );
        })}

        {/* Polar Ice Caps (Gleaming white/ice cyan) */}
        {/* North Pole Cap */}
        <ellipse
          cx="0"
          cy={-radius * 0.86}
          rx={radius * 0.42}
          ry={radius * 0.14}
          fill="#f8fafc"
          opacity={0.92}
        />
        {/* South Pole Cap (Antarctica) */}
        <ellipse
          cx="0"
          cy={radius * 0.86}
          rx={radius * 0.48}
          ry={radius * 0.15}
          fill="#f8fafc"
          opacity={0.92}
        />
      </g>

      {/* Bulletproof Day/Night Terminator Shadow:
          Covers the hemisphere directed away from the Sun (sunAngleRad + PI)
          without depending on fragile linearGradient IDs */}
      <g
        transform={`rotate(${((sunAngleRad + Math.PI) * 180) / Math.PI})`}
        clipPath={`url(#${clipId})`}
      >
        {/* Dark night hemisphere shadow */}
        <path
          d={`M 0 ${-radius * 1.1} A ${radius * 1.1} ${radius * 1.1} 0 0 1 0 ${radius * 1.1} Z`}
          fill="#02040a"
          opacity={0.88}
        />
        {/* Soft twilight terminator transition */}
        <ellipse
          cx="0"
          cy="0"
          rx={radius * 0.22}
          ry={radius * 1.05}
          fill="#02040a"
          opacity={0.5}
        />
      </g>

      {/* Outer Rim Crisp Border */}
      <circle
        r={radius}
        fill="none"
        stroke="rgba(56, 189, 248, 0.4)"
        strokeWidth="0.8"
      />

      {/* Axial Tilt Details (Axis rod, Protractor arc, and Poles) */}
      {showAxisDetails && (
        <g>
          {/* True Vertical Reference (Dashed) */}
          <line
            x1="0"
            y1={-radius * 1.7}
            x2="0"
            y2={radius * 1.7}
            stroke={ASTRO.textMuted}
            strokeWidth="0.8"
            strokeDasharray="2,3"
            opacity={0.6}
          />

          {/* Tilted Axis of Rotation */}
          <g transform={`rotate(${axialTiltDeg})`}>
            {/* Axis Line through globe */}
            <line
              x1="0"
              y1={-radius * 1.85}
              x2="0"
              y2={radius * 1.85}
              stroke={ASTRO.cyan}
              strokeWidth="1.2"
              strokeDasharray="4,2"
            />
            {/* North Pole Marker */}
            <circle cx="0" cy={-radius * 1.85} r="2.5" fill={ASTRO.cyan} />
            <text
              x="0"
              y={-radius * 1.85 - 8}
              fill={ASTRO.cyan}
              fontFamily={FONT_MONO}
              fontSize="9"
              textAnchor="middle"
              fontWeight="500"
            >
              N
            </text>
            {/* South Pole Marker */}
            <circle cx="0" cy={radius * 1.85} r="2.5" fill={ASTRO.cyan} />
            <text
              x="0"
              y={radius * 1.85 + 14}
              fill={ASTRO.cyan}
              fontFamily={FONT_MONO}
              fontSize="9"
              textAnchor="middle"
              fontWeight="500"
            >
              S
            </text>

            {/* Rotational Direction Arrow around Equator */}
            <path
              d={`M ${-radius * 1.2} 0 A ${radius * 1.2} ${radius * 0.35} 0 0 0 ${radius * 1.2} 0`}
              fill="none"
              stroke={ASTRO.goldBright}
              strokeWidth="1.2"
              strokeDasharray="3,3"
            />
            <polygon
              points={`${radius * 1.2},0 ${radius * 1.15},-3.5 ${radius * 1.28},-1`}
              fill={ASTRO.goldBright}
            />
          </g>

          {/* Angle Protractor Arc showing 23.44° */}
          <path
            d={`M 0 ${-radius * 1.45} A ${radius * 1.45} ${radius * 1.45} 0 0 1 ${
              Math.sin((axialTiltDeg * Math.PI) / 180) * (radius * 1.45)
            } ${-Math.cos((axialTiltDeg * Math.PI) / 180) * (radius * 1.45)}`}
            fill="none"
            stroke={ASTRO.goldBright}
            strokeWidth="1"
          />
          <text
            x={radius * 0.65}
            y={-radius * 1.3}
            fill={ASTRO.goldBright}
            fontFamily={FONT_MONO}
            fontSize="9"
            fontWeight="400"
          >
            23.44°
          </text>
        </g>
      )}

      {/* Earth Label */}
      {showLabels && (
        <g transform={`translate(0, ${radius + 24})`} textAnchor="middle">
          <text
            fill={ASTRO.cyan}
            fontFamily={FONT_MONO}
            fontSize="11"
            fontWeight="400"
            letterSpacing="2"
          >
            TERRA
          </text>
          <text
            y="13"
            fill={ASTRO.textSecondary}
            fontFamily={FONT_SANS}
            fontSize="9"
            fontWeight="300"
            letterSpacing="0.6"
          >
            R = 6.371 km | T_rot = 23h 56m 04s
          </text>
        </g>
      )}
    </g>
  );
};

// Moon Vector Component with crater topography, solid fallback and tidal locking indicator
export const MoonSVG: React.FC<{
  x: number;
  y: number;
  radius?: number;
  earthX?: number;
  earthY?: number;
  sunAngleRad?: number;
  prefix?: string;
  showTidalBeam?: boolean;
  showLabels?: boolean;
}> = ({
  x,
  y,
  radius = 11,
  earthX = 0,
  earthY = 0,
  sunAngleRad = 0,
  prefix = "moon",
  showTidalBeam = true,
  showLabels = true,
}) => {
  const moonClipId = `${prefix}-clip`;
  const angleToEarth = Math.atan2(earthY - y, earthX - x);

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={moonClipId}>
          <circle r={radius} />
        </clipPath>
      </defs>

      {/* Tidal Lock Gravity Vector toward Earth */}
      {showTidalBeam && (
        <g>
          <line
            x1="0"
            y1="0"
            x2={earthX - x}
            y2={earthY - y}
            stroke={ASTRO.cyanDim}
            strokeWidth="0.8"
            strokeDasharray="3,5"
          />
          {/* Near-side marker pointer on the Moon's surface facing Earth */}
          <circle
            cx={Math.cos(angleToEarth) * radius}
            cy={Math.sin(angleToEarth) * radius}
            r="1.8"
            fill={ASTRO.cyan}
          />
        </g>
      )}

      {/* Moon Base Disc with solid color fallback */}
      <circle r={radius} fill="#cbd5e1" />

      {/* Lunar Craters / Maria (Vector details) */}
      <g clipPath={`url(#${moonClipId})`} fill="#64748b" opacity={0.65}>
        <circle cx={-radius * 0.25} cy={-radius * 0.2} r={radius * 0.32} />
        <circle cx={radius * 0.2} cy={-radius * 0.3} r={radius * 0.22} />
        <circle cx={-radius * 0.15} cy={radius * 0.3} r={radius * 0.25} />
        <circle cx={radius * 0.1} cy={radius * 0.55} r={radius * 0.1} fill="#e2e8f0" />
      </g>

      {/* Bulletproof Moon Terminator Shadow */}
      <g
        transform={`rotate(${((sunAngleRad + Math.PI) * 180) / Math.PI})`}
        clipPath={`url(#${moonClipId})`}
      >
        <path
          d={`M 0 ${-radius * 1.1} A ${radius * 1.1} ${radius * 1.1} 0 0 1 0 ${radius * 1.1} Z`}
          fill="#020409"
          opacity={0.88}
        />
      </g>

      {/* Subtle Moon Rim Outline */}
      <circle
        r={radius}
        fill="none"
        stroke="rgba(203, 213, 225, 0.4)"
        strokeWidth="0.6"
      />

      {/* Moon Label */}
      {showLabels && (
        <g transform={`translate(0, ${radius + 16})`} textAnchor="middle">
          <text
            fill={ASTRO.moonGrey}
            fontFamily={FONT_MONO}
            fontSize="9"
            fontWeight="400"
            letterSpacing="1"
          >
            LUA
          </text>
        </g>
      )}
    </g>
  );
};

// Scientific HUD Card Container for explanatory descriptions
export const ScientificCard: React.FC<{
  title: string;
  subtitle: string;
  category: string;
  children: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}> = ({ title, subtitle, category, children, width = 460, style }) => {
  return (
    <div
      style={{
        width,
        backgroundColor: ASTRO.cardBg,
        backdropFilter: "blur(12px)",
        border: `1px solid ${ASTRO.borderDim}`,
        borderRadius: 8,
        padding: "24px 28px",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.6), 0 0 1px rgba(56, 189, 248, 0.25)",
        position: "relative",
        color: ASTRO.textPrimary,
        ...style,
      }}
    >
      {/* Corner Brackets */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 12,
          height: 12,
          borderTop: `2px solid ${ASTRO.cyan}`,
          borderLeft: `2px solid ${ASTRO.cyan}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: 12,
          height: 12,
          borderBottom: `2px solid ${ASTRO.cyan}`,
          borderRight: `2px solid ${ASTRO.cyan}`,
        }}
      />

      {/* Category Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontFamily: FONT_MONO,
          fontSize: 10,
          fontWeight: 400,
          letterSpacing: 2,
          color: ASTRO.cyan,
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: ASTRO.cyan,
            boxShadow: `0 0 8px ${ASTRO.cyan}`,
          }}
        />
        {category}
      </div>

      {/* Main Title */}
      <h2
        style={{
          fontFamily: FONT_SANS,
          fontSize: 26,
          fontWeight: 300,
          margin: "0 0 4px 0",
          letterSpacing: "-0.01em",
          color: "#ffffff",
        }}
      >
        {title}
      </h2>

      {/* Subtitle */}
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 13,
          fontWeight: 300,
          color: ASTRO.textSecondary,
          marginBottom: 16,
          letterSpacing: "0.02em",
        }}
      >
        {subtitle}
      </div>

      <div
        style={{
          width: "100%",
          height: 1,
          backgroundColor: ASTRO.borderDim,
          marginBottom: 16,
        }}
      />

      {/* Content */}
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 14,
          lineHeight: 1.65,
          fontWeight: 200,
          color: ASTRO.textPrimary,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Telemetry Metric Pill
export const TelemetryPill: React.FC<{
  label: string;
  value: string;
  unit?: string;
  accent?: string;
}> = ({ label, value, unit, accent = ASTRO.cyan }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        padding: "10px 14px",
        backgroundColor: "rgba(15, 23, 42, 0.6)",
        border: `1px solid ${ASTRO.borderDim}`,
        borderRadius: 4,
        minWidth: 120,
      }}
    >
      <span
        style={{
          fontFamily: FONT_MONO,
          fontSize: 10,
          fontWeight: 400,
          letterSpacing: 1.2,
          color: ASTRO.textMuted,
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 400,
            color: accent,
          }}
        >
          {value}
        </span>
        {unit && (
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 11,
              fontWeight: 300,
              color: ASTRO.textSecondary,
            }}
          >
            {unit}
          </span>
        )}
      </div>
    </div>
  );
};
