import React, { useId } from "react";

// Project 1: Home-Lab Auto-Hébergé — Emerald / Mint (#10b981 & #34d399)
export const ChipArtwork = () => {
  const uid = useId().replace(/:/g, "");
  const haloId = `chipHalo-${uid}`;
  const gradId = `chipGrad-${uid}`;
  const patId = `chipDots-${uid}`;

  return (
    <svg
      viewBox="0 0 200 160"
      className="card-artwork-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#10b981" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#34d399" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#059669" stopOpacity="0.72" />
        </linearGradient>
        <pattern id={patId} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="0.9" fill="#d1fae5" opacity="0.58" />
        </pattern>
      </defs>

      <circle cx="100" cy="80" r="62" fill={`url(#${haloId})`} />

      {/* Server / Cluster IC Pins */}
      <g stroke="#34d399" strokeWidth="2.1" strokeLinecap="round" opacity="0.85">
        <line x1="80" y1="35" x2="80" y2="48" />
        <line x1="93" y1="35" x2="93" y2="48" />
        <line x1="107" y1="35" x2="107" y2="48" />
        <line x1="120" y1="35" x2="120" y2="48" />
        <line x1="80" y1="112" x2="80" y2="125" />
        <line x1="93" y1="112" x2="93" y2="125" />
        <line x1="107" y1="112" x2="107" y2="125" />
        <line x1="120" y1="112" x2="120" y2="125" />
        <line x1="55" y1="60" x2="68" y2="60" />
        <line x1="55" y1="73" x2="68" y2="73" />
        <line x1="55" y1="87" x2="68" y2="87" />
        <line x1="55" y1="100" x2="68" y2="100" />
        <line x1="132" y1="60" x2="145" y2="60" />
        <line x1="132" y1="73" x2="145" y2="73" />
        <line x1="132" y1="87" x2="145" y2="87" />
        <line x1="132" y1="100" x2="145" y2="100" />
      </g>

      <rect x="68" y="48" width="64" height="64" rx="10" fill={`url(#${gradId})`} />
      <rect x="68" y="48" width="64" height="64" rx="10" fill={`url(#${patId})`} opacity="0.82" />
      <rect x="68" y="48" width="64" height="64" rx="10" fill="none" stroke="#a7f3d0" strokeWidth="1.3" opacity="0.82" />

      <rect x="84" y="64" width="32" height="32" rx="5" fill="#06120e" stroke="#6ee7b7" strokeWidth="1.3" />
      <circle cx="100" cy="80" r="5.5" fill="#34d399" />
      <circle cx="100" cy="80" r="2.2" fill="#ecfdf5" />
    </svg>
  );
};

// Project 2: Moteur d'Indexation TCP — Amber / Golden Orange (#f59e0b & #fbbf24)
export const CubeArtwork = () => {
  const uid = useId().replace(/:/g, "");
  const haloId = `cubeHalo-${uid}`;

  return (
    <svg
      viewBox="0 0 200 160"
      className="card-artwork-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="84" r="62" fill={`url(#${haloId})`} />

      <circle cx="100" cy="80" r="50" fill="none" stroke="#f59e0b" strokeWidth="0.95" strokeDasharray="2 4" opacity="0.58" />
      <line x1="45" y1="80" x2="155" y2="80" stroke="#fbbf24" strokeWidth="0.85" strokeDasharray="3 4" opacity="0.42" />
      <line x1="100" y1="25" x2="100" y2="135" stroke="#fbbf24" strokeWidth="0.85" strokeDasharray="3 4" opacity="0.42" />

      <polygon points="100,44 136,64 100,84 64,64" fill="#fde68a" opacity="0.92" />
      <polygon points="100,84 136,64 136,106 100,126" fill="#fbbf24" opacity="0.84" />
      <polygon points="64,64 100,84 100,126 64,106" fill="#d97706" opacity="0.9" />

      <polyline points="64,64 100,84 136,64" stroke="#fffbeb" strokeWidth="1.25" fill="none" opacity="0.9" />
      <line x1="100" y1="84" x2="100" y2="126" stroke="#fffbeb" strokeWidth="1.25" opacity="0.9" />

      <circle cx="100" cy="44" r="3" fill="#ffffff" />
      <circle cx="136" cy="64" r="3" fill="#ffffff" />
      <circle cx="64" cy="64" r="3" fill="#ffffff" />
      <circle cx="100" cy="84" r="3.6" fill="#fef3c7" />
      <circle cx="136" cy="106" r="3" fill="#fbbf24" />
      <circle cx="64" cy="106" r="3" fill="#f59e0b" />
      <circle cx="100" cy="126" r="3" fill="#fbbf24" />
    </svg>
  );
};

// Project 3: Pipelines d'Automatisation & Veille Cyber — Luminous Violet / Indigo (#8b5cf6 & #a78bfa)
export const OrbArtwork = () => {
  const uid = useId().replace(/:/g, "");
  const gradId = `orbGlow-${uid}`;
  const haloId = `orbHalo-${uid}`;
  const patId = `stipplePattern-${uid}`;

  return (
    <svg
      viewBox="0 0 200 160"
      className="card-artwork-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gradId} x1="20%" y1="20%" x2="80%" y2="80%">
          <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.96" />
          <stop offset="45%" stopColor="#a78bfa" stopOpacity="0.9" />
          <stop offset="85%" stopColor="#7c3aed" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.3" />
        </linearGradient>
        <pattern id={patId} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#ede9fe" opacity="0.62" />
          <circle cx="0" cy="0" r="0.6" fill="#a78bfa" opacity="0.45" />
        </pattern>
      </defs>

      <circle cx="100" cy="80" r="64" fill={`url(#${haloId})`} />

      <ellipse
        cx="100"
        cy="80"
        rx="72"
        ry="52"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="1.25"
        strokeDasharray="1.5 3.5"
        transform="rotate(-22 100 80)"
        opacity="0.78"
      />
      <ellipse
        cx="100"
        cy="80"
        rx="64"
        ry="36"
        fill="none"
        stroke="#ede9fe"
        strokeWidth="1.2"
        strokeDasharray="2 3"
        transform="rotate(32 100 80)"
        opacity="0.82"
      />

      <circle cx="100" cy="80" r="40" fill={`url(#${gradId})`} />
      <circle cx="100" cy="80" r="39" fill={`url(#${patId})`} opacity="0.85" />

      <path
        d="M 68 62 A 38 38 0 0 1 126 54 A 42 42 0 0 0 68 62 Z"
        fill="#ffffff"
        opacity="0.68"
      />
      <ellipse
        cx="86"
        cy="70"
        rx="13"
        ry="17"
        fill="#ede9fe"
        opacity="0.88"
        transform="rotate(-15 86 70)"
      />
    </svg>
  );
};

// Project 4: Infrastructure Réseau Multi-Sites — Electric Cyan / Sky Blue (#06b6d4 & #38bdf8)
export const ShieldArtwork = () => {
  const uid = useId().replace(/:/g, "");
  const haloId = `shieldHalo-${uid}`;
  const gradId = `shieldGrad-${uid}`;
  const patId = `shieldDots-${uid}`;

  return (
    <svg
      viewBox="0 0 200 160"
      className="card-artwork-svg"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#06b6d4" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#083344" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#cffafe" stopOpacity="0.96" />
          <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0891b2" stopOpacity="0.66" />
        </linearGradient>
        <pattern id={patId} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="0.95" fill="#bae6fd" opacity="0.72" />
        </pattern>
      </defs>

      <circle cx="100" cy="80" r="62" fill={`url(#${haloId})`} />
      <circle cx="100" cy="80" r="54" fill="none" stroke="#22d3ee" strokeWidth="0.95" strokeDasharray="2 4" opacity="0.62" />

      <path
        d="M 100 32 L 138 48 L 138 82 C 138 106 118 122 100 130 C 82 122 62 106 62 82 L 62 48 Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M 100 32 L 138 48 L 138 82 C 138 106 118 122 100 130 C 82 122 62 106 62 82 L 62 48 Z"
        fill={`url(#${patId})`}
        opacity="0.8"
      />
      <path
        d="M 100 32 L 138 48 L 138 82 C 138 106 118 122 100 130 C 82 122 62 106 62 82 L 62 48 Z"
        fill="none"
        stroke="#e0f2fe"
        strokeWidth="1.25"
        opacity="0.82"
      />
      <path d="M 100 44 L 100 118" stroke="#ecfeff" strokeWidth="1.15" opacity="0.58" />
      <circle cx="100" cy="78" r="11" fill="#06121a" stroke="#67e8f9" strokeWidth="1.5" />
      <circle cx="100" cy="78" r="4.5" fill="#38bdf8" />
    </svg>
  );
};

// Keep named aliases for compatibility with existing editor presets
export const LeafArtwork = OrbArtwork;
export const PawArtwork = ShieldArtwork;
export const ShurikenArtwork = CubeArtwork;
export const ApertureArtwork = OrbArtwork;
export const WaveArtwork = CubeArtwork;

export const ProjectArtworkIcon = ({ type }) => {
  switch (type) {
    case "cube":
    case "shuriken":
    case "wave":
      return <CubeArtwork />;
    case "shield":
    case "paw":
      return <ShieldArtwork />;
    case "chip":
      return <ChipArtwork />;
    case "orb":
    case "leaf":
    case "aperture":
    default:
      return <OrbArtwork />;
  }
};
