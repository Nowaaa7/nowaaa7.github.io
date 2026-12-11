import React, { useId, useMemo } from "react";

export function LiquidGlass({
  children,
  className = "",
  radius = 999,
  scale = 26,
  aberration = 5,
  bevelDepth = 22,
  frost = 0.35,
  tint = 0.1,
  style = {},
}) {
  const filterId = useId().replace(/:/g, "");

  // Génération d'une carte de déplacement SVG lisse (biseau périphérique + lentille centrale)
  const displacementMapUrl = useMemo(() => {
    const size = 128;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs>
        <radialGradient id="lens" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgb(128,128,128)" />
          <stop offset="${Math.max(40, 100 - bevelDepth)}%" stop-color="rgb(128,128,128)" />
          <stop offset="92%" stop-color="rgb(165,95,128)" />
          <stop offset="100%" stop-color="rgb(95,165,128)" />
        </radialGradient>
      </defs>
      <rect width="${size}" height="${size}" fill="url(#lens)" />
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }, [bevelDepth]);

  const blurPx = Math.round(frost * 28);

  return (
    <div
      className={`liquid-glass-surface ${className}`.trim()}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: typeof radius === "number" ? `${radius}px` : radius,
        backdropFilter: `url(#${filterId}) blur(${blurPx}px) saturate(190%)`,
        WebkitBackdropFilter: `blur(${blurPx}px) saturate(190%)`,
        background: `linear-gradient(135deg, rgba(255,255,255,${(tint + 0.08).toFixed(2)}) 0%, rgba(59,130,246,${tint.toFixed(2)}) 50%, rgba(255,255,255,0.03) 100%)`,
        border: "1px solid rgba(255, 255, 255, 0.28)",
        boxShadow:
          "inset 0 1px 1px 0 rgba(255, 255, 255, 0.55), inset 0 -1px 2px 0 rgba(255, 255, 255, 0.12), 0 8px 24px -4px rgba(0, 0, 0, 0.55)",
        ...style,
      }}
    >
      <svg
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 0,
          height: 0,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <defs>
          <filter
            id={filterId}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feImage href={displacementMapUrl} result="dispMap" preserveAspectRatio="none" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale={scale + aberration}
              xChannelSelector="R"
              yChannelSelector="G"
              result="redShift"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale={scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="greenShift"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              scale={Math.max(0, scale - aberration)}
              xChannelSelector="R"
              yChannelSelector="G"
              result="blueShift"
            />
            <feColorMatrix
              in="redShift"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="r"
            />
            <feColorMatrix
              in="greenShift"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="g"
            />
            <feColorMatrix
              in="blueShift"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="b"
            />
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}

export default LiquidGlass;
