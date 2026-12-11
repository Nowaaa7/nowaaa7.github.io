import React, { useRef, useEffect, useState } from "react";
import { asciiData } from "../assets/asciiData";

// Module-level cache to persist between remounts
const memoryCache = {};

const CHARS = " .:-=+*#%@".split("");

const calculateSize = (width) => {
  if (width <= 480) {
    return Math.min(240, width - 48);
  }
  if (width <= 820) {
    return 260;
  }
  return 320;
};

/**
 * Generates an interactive technical ASCII emblem ("NJ" monogram + network node ring)
 * on an offscreen canvas so AsciiPortrait never depends on broken external image files.
 */
function buildProceduralAvatar(targetSize) {
  const offscreen = document.createElement("canvas");
  const offCtx = offscreen.getContext("2d");
  offscreen.width = targetSize;
  offscreen.height = targetSize;

  const cx = targetSize / 2;
  const cy = targetSize / 2;
  const rOuter = targetSize * 0.41;
  const rMid = targetSize * 0.31;

  offCtx.clearRect(0, 0, targetSize, targetSize);

  // Subtle concentric telemetry rings
  offCtx.strokeStyle = "rgba(180, 210, 255, 0.52)";
  offCtx.lineWidth = Math.max(2, targetSize * 0.012);
  offCtx.beginPath();
  offCtx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  offCtx.stroke();

  offCtx.strokeStyle = "rgba(150, 190, 255, 0.36)";
  offCtx.lineWidth = Math.max(1.5, targetSize * 0.008);
  offCtx.beginPath();
  offCtx.arc(cx, cy, rMid, 0, Math.PI * 2);
  offCtx.stroke();

  // 6 perimeter network nodes with subtle spokes
  const nodes = 6;
  for (let i = 0; i < nodes; i++) {
    const angle = (i / nodes) * Math.PI * 2 - Math.PI / 2;
    const nx = cx + Math.cos(angle) * rOuter;
    const ny = cy + Math.sin(angle) * rOuter;
    const ix = cx + Math.cos(angle) * rMid;
    const iy = cy + Math.sin(angle) * rMid;

    offCtx.strokeStyle = "rgba(170, 205, 255, 0.42)";
    offCtx.lineWidth = Math.max(1.5, targetSize * 0.009);
    offCtx.beginPath();
    offCtx.moveTo(ix, iy);
    offCtx.lineTo(nx, ny);
    offCtx.stroke();

    offCtx.fillStyle = "rgba(255, 255, 255, 0.92)";
    offCtx.beginPath();
    offCtx.arc(nx, ny, targetSize * 0.028, 0, Math.PI * 2);
    offCtx.fill();
  }

  // Bold centered monogram "NJ"
  offCtx.fillStyle = "#ffffff";
  offCtx.font = `700 ${Math.round(targetSize * 0.31)}px "Inter", "Segoe UI", sans-serif`;
  offCtx.textAlign = "center";
  offCtx.textBaseline = "middle";
  offCtx.fillText("NJ", cx, cy + targetSize * 0.015);

  const imageData = offCtx.getImageData(0, 0, targetSize, targetSize);
  const pixels = imageData.data;

  const rawParticles = [];
  const isCompact = targetSize <= 260;
  const fontSize = isCompact ? 5.5 : 6.5;
  const colGap = fontSize * 0.72;
  const rowGap = fontSize * 1.1;

  for (let y = 0; y < targetSize; y += rowGap) {
    for (let x = 0; x < targetSize; x += colGap) {
      const i = (Math.floor(y) * targetSize + Math.floor(x)) * 4;
      const a = pixels[i + 3];

      if (a > 72) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const brightness = ((r + g + b) / (3 * 255)) * (a / 255);
        const charIndex = Math.max(
          1,
          Math.min(CHARS.length - 1, Math.floor(brightness * (CHARS.length - 1)))
        );

        rawParticles.push({
          x: Number(x.toFixed(1)),
          y: Number(y.toFixed(1)),
          char: CHARS[charIndex],
          alpha: Number((0.42 + brightness * 0.58).toFixed(2)),
          bright: brightness > 0.72,
        });
      }
    }
  }
  return rawParticles;
}

const AsciiPortrait = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const mouseTargetRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef([]);
  const startTimeRef = useRef(null);
  const [size, setSize] = useState(() =>
    typeof window !== "undefined" ? calculateSize(window.innerWidth) : 320
  );
  const [dataReady, setDataReady] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      setSize(calculateSize(window.innerWidth));
    };

    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const createParticlesFromRaw = (rawParticles, isCompact) => {
    const fontSize = isCompact ? 5.5 : 6.5;
    return rawParticles.map((p) => ({
      x: p.x + (Math.random() - 0.5) * 260,
      y: p.y + (Math.random() - 0.5) * 260,
      targetX: p.x,
      targetY: p.y,
      vx: 0,
      vy: 0,
      char: p.char,
      fontSize,
      baseAlpha: p.alpha,
      currentAlpha: 0,
      bright: Boolean(p.bright),
      delay: Math.random() * 0.35,
      shimmer: Math.random() * Math.PI * 2,
    }));
  };

  useEffect(() => {
    const isCompact = size <= 260;

    if (asciiData[size] && asciiData[size].length > 0) {
      particlesRef.current = createParticlesFromRaw(asciiData[size], isCompact);
      setDataReady(true);
      startTimeRef.current = performance.now();
      return;
    }

    if (memoryCache[size]) {
      particlesRef.current = createParticlesFromRaw(memoryCache[size], isCompact);
      setDataReady(true);
      startTimeRef.current = performance.now();
      return;
    }

    const raw = buildProceduralAvatar(size);
    memoryCache[size] = raw;
    particlesRef.current = createParticlesFromRaw(raw, isCompact);
    setDataReady(true);
    startTimeRef.current = performance.now();
  }, [size]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let animationId;

    const draw = () => {
      animationId = requestAnimationFrame(draw);

      ctx.clearRect(0, 0, size, size);

      if (!dataReady || !particlesRef.current.length) return;

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const mouseTarget = mouseTargetRef.current;
      const elapsed = (performance.now() - startTimeRef.current) / 1000;

      mouse.x += (mouseTarget.x - mouse.x) * 0.15;
      mouse.y += (mouseTarget.y - mouse.y) * 0.15;

      const isCompact = size <= 260;
      const fontSize = isCompact ? 5.5 : 6.5;
      ctx.font = `600 ${fontSize}px "Geist Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      particles.forEach((p) => {
        const particleTime = elapsed - p.delay;
        if (particleTime < 0) return;

        const fadeProgress = Math.min(particleTime / 1.2, 1);
        const easedFade = 1 - Math.pow(1 - fadeProgress, 2);

        const isActive = mouse.active || particleTime < 2.8;
        const shimmerVal = isActive ? Math.sin(elapsed * 2 + p.shimmer) * 0.08 : 0;
        p.currentAlpha = Math.max(0, Math.min(1, p.baseAlpha * easedFade + shimmerVal));

        const moveProgress = Math.min(particleTime / 2.2, 1);
        const easedMove = 1 - Math.pow(1 - moveProgress, 3);

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = size * 0.22;

          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 4;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        const dx = p.targetX - p.x;
        const dy = p.targetY - p.y;

        const pullStrength = 0.015 + easedMove * 0.085;
        p.vx += dx * pullStrength;
        p.vy += dy * pullStrength;

        if (isActive) {
          const breathX = Math.sin(elapsed * 0.6 + p.targetY * 0.08) * 0.12;
          const breathY = Math.cos(elapsed * 0.6 + p.targetX * 0.08) * 0.12;
          p.vx += breathX;
          p.vy += breathY;
          p.vx *= 0.91;
          p.vy *= 0.91;
        } else {
          p.vx *= 0.84;
          p.vy *= 0.84;

          if (particleTime > 3.5 && Math.abs(dx) < 0.02 && Math.abs(dy) < 0.02) {
            p.x = p.targetX;
            p.y = p.targetY;
            p.vx = 0;
            p.vy = 0;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.bright
          ? `rgba(147, 197, 253, ${p.currentAlpha})`
          : `rgba(59, 130, 246, ${p.currentAlpha})`;
        ctx.fillText(p.char, p.x, p.y);
      });
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = size / (rect.width || size);
      const scaleY = size / (rect.height || size);
      mouseTargetRef.current.x = (e.clientX - rect.left) * scaleX;
      mouseTargetRef.current.y = (e.clientY - rect.top) * scaleY;
      mouseRef.current.active = true;
    };

    const handleTouchMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      const scaleX = size / (rect.width || size);
      const scaleY = size / (rect.height || size);
      mouseTargetRef.current.x = (touch.clientX - rect.left) * scaleX;
      mouseTargetRef.current.y = (touch.clientY - rect.top) * scaleY;
      mouseRef.current.active = true;
      if (e.cancelable) e.preventDefault();
    };

    const handleLeave = () => {
      mouseRef.current.active = false;
      mouseTargetRef.current.x = -1000;
      mouseTargetRef.current.y = -1000;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleLeave);
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
    canvas.addEventListener("touchend", handleLeave);

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleLeave);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleLeave);
    };
  }, [size, dataReady]);

  return (
    <canvas
      ref={canvasRef}
      className="ascii-portrait-canvas"
      aria-label="Avatar ASCII interactif Noa Jodry"
      role="img"
      style={{
        width: "100%",
        height: "100%",
        maxWidth: `${size}px`,
        maxHeight: `${size}px`,
        cursor: "crosshair",
        touchAction: "none",
      }}
    />
  );
};

export default AsciiPortrait;
