import React from "react";

/**
 * Lightweight vector icons with softened brand colors for key technologies
 * across the technical stack and project tag chips.
 */
const TechIcon = ({ name = "", fallbackColor = "#3b82f6", size = 13 }) => {
  const key = String(name).toLowerCase();

  // Linux (Debian / Ubuntu)
  if (key.includes("linux")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <path
          d="M12 3c-2.2 0-3.8 1.9-3.8 4.4 0 1.3.4 2.4.9 3.3-.9 1.1-1.9 2.9-1.9 4.8 0 2.5 1.8 4.5 4.8 4.5s4.8-2 4.8-4.5c0-1.9-1-3.7-1.9-4.8.5-.9.9-2 .9-3.3C15.8 4.9 14.2 3 12 3Z"
          stroke="#34d399"
          strokeWidth="1.8"
          fill="rgba(16, 185, 129, 0.16)"
        />
        <circle cx="10.4" cy="7.4" r="0.9" fill="#f8fafc" />
        <circle cx="13.6" cy="7.4" r="0.9" fill="#f8fafc" />
        <path d="M10.6 9.7c.9.7 1.9.7 2.8 0" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Docker
  if (key.includes("docker")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <rect x="4" y="10" width="3" height="2.6" rx="0.5" fill="#38bdf8" />
        <rect x="8" y="10" width="3" height="2.6" rx="0.5" fill="#38bdf8" />
        <rect x="12" y="10" width="3" height="2.6" rx="0.5" fill="#38bdf8" />
        <rect x="8" y="6.6" width="3" height="2.6" rx="0.5" fill="#7dd3fc" />
        <rect x="12" y="6.6" width="3" height="2.6" rx="0.5" fill="#7dd3fc" />
        <path
          d="M2.5 14h15.2c1.2 0 2.4-.6 3.1-1.6.5.9.5 2.2-.3 3.2-1.4 2-4.2 3.4-7.8 3.4-5.2 0-9.4-2.1-10.2-5Z"
          fill="rgba(56, 189, 248, 0.25)"
          stroke="#38bdf8"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Python
  if (key.includes("python")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <path
          d="M12 3.5c-3 0-4 .9-4 2.7v2h4.2v.9H6.4C4.6 9.1 3.5 10.3 3.5 12.6s1.1 3.5 2.9 3.5h1.5v-2.1c0-1.6 1.3-2.9 3-2.9h4.2c1.4 0 2.4-1 2.4-2.4V6.2c0-1.8-1.5-2.7-5.5-2.7Z"
          fill="rgba(56, 189, 248, 0.22)"
          stroke="#60a5fa"
          strokeWidth="1.5"
        />
        <path
          d="M12 20.5c3 0 4-.9 4-2.7v-2h-4.2v-.9h5.8c1.8 0 2.9-1.2 2.9-3.5s-1.1-3.5-2.9-3.5h-1.5V10c0 1.6-1.3 2.9-3 2.9H8.9c-1.4 0-2.4 1-2.4 2.4v2.5c0 1.8 1.5 2.7 5.5 2.7Z"
          fill="rgba(245, 158, 11, 0.22)"
          stroke="#f59e0b"
          strokeWidth="1.5"
        />
        <circle cx="9.8" cy="6.1" r="0.85" fill="#93c5fd" />
        <circle cx="14.2" cy="17.9" r="0.85" fill="#fcd34d" />
      </svg>
    );
  }

  // Cisco IOS
  if (key.includes("cisco")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <g stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round">
          <line x1="3" y1="14" x2="3" y2="11" />
          <line x1="6.6" y1="15" x2="6.6" y2="8.5" />
          <line x1="10.2" y1="14" x2="10.2" y2="11" />
          <line x1="13.8" y1="14" x2="13.8" y2="11" />
          <line x1="17.4" y1="15" x2="17.4" y2="8.5" />
          <line x1="21" y1="14" x2="21" y2="11" />
        </g>
      </svg>
    );
  }

  // Windows Server / Active Directory
  if (key.includes("windows") || key.includes("active directory")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <rect x="3.5" y="4" width="7.6" height="7.2" rx="1.2" fill="rgba(56, 189, 248, 0.25)" stroke="#60a5fa" strokeWidth="1.4" />
        <rect x="12.9" y="4" width="7.6" height="7.2" rx="1.2" fill="rgba(56, 189, 248, 0.25)" stroke="#60a5fa" strokeWidth="1.4" />
        <rect x="3.5" y="12.8" width="7.6" height="7.2" rx="1.2" fill="rgba(56, 189, 248, 0.25)" stroke="#38bdf8" strokeWidth="1.4" />
        <rect x="12.9" y="12.8" width="7.6" height="7.2" rx="1.2" fill="rgba(56, 189, 248, 0.25)" stroke="#38bdf8" strokeWidth="1.4" />
      </svg>
    );
  }

  // PostgreSQL
  if (key.includes("postgresql") || key.includes("postgres")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="rgba(129, 140, 248, 0.22)" stroke="#818cf8" strokeWidth="1.6" />
        <path d="M5 6.5v10.5c0 1.7 3.1 3 7 3s7-1.3 7-3V6.5" stroke="#818cf8" strokeWidth="1.6" />
        <path d="M5 11.8c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="#a5b4fc" strokeWidth="1.4" strokeOpacity="0.8" />
      </svg>
    );
  }

  // n8n
  if (key.includes("n8n")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <path d="M7.5 12h4l2.5-4h2.5M11.5 12l2.5 4h2.5" stroke="#fb923c" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5.2" cy="12" r="2.2" fill="rgba(251, 113, 133, 0.25)" stroke="#fb7185" strokeWidth="1.6" />
        <circle cx="18.6" cy="8" r="2.1" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.6" />
        <circle cx="18.6" cy="16" r="2.1" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.6" />
      </svg>
    );
  }

  // Git
  if (key === "git" || key.startsWith("git ")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <circle cx="7" cy="6" r="2.2" stroke="#fb923c" strokeWidth="1.7" fill="rgba(249, 115, 22, 0.2)" />
        <circle cx="7" cy="18" r="2.2" stroke="#fb923c" strokeWidth="1.7" fill="rgba(249, 115, 22, 0.2)" />
        <circle cx="17" cy="10" r="2.2" stroke="#f97316" strokeWidth="1.7" fill="rgba(249, 115, 22, 0.2)" />
        <path d="M7 8.2v7.6M9.2 6.8c3.2.6 5.6 1.2 5.6 3.2" stroke="#fb923c" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Proxmox / VMware
  if (key.includes("proxmox") || key.includes("vmware")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <rect x="4" y="4.5" width="16" height="6" rx="1.8" fill="rgba(16, 185, 129, 0.16)" stroke="#34d399" strokeWidth="1.5" />
        <rect x="4" y="13.5" width="16" height="6" rx="1.8" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" strokeWidth="1.5" />
        <circle cx="8" cy="7.5" r="0.9" fill="#6ee7b7" />
        <circle cx="8" cy="16.5" r="0.9" fill="#34d399" />
      </svg>
    );
  }

  // Bash / Flask / Sockets TCP / API REST / Web GUI
  if (key.includes("bash") || key.includes("flask") || key.includes("tcp") || key.includes("api") || key.includes("gui")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className="tech-svg-icon">
        <path d="M5 7l5 5-5 5M12 17h7" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Fallback subtle luminous dot tinted with category accent
  return (
    <span
      className="tech-dot-indicator"
      style={{ "--dot-color": fallbackColor }}
      aria-hidden="true"
    />
  );
};

export default TechIcon;
