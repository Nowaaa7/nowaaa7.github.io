import React, { useEffect, useRef } from "react";
import "../styles/NetworkFieldCanvas.css";

/**
 * Ultra-sober abstract network topology / undulating geometric mesh canvas.
 * Renders a subtle dot grid connected by fine luminous wave lines that respond
 * slowly to cursor movement, anchored over #06070a with a soft midnight blue halo.
 */
const NetworkFieldCanvas = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let spacingX = 56;
    let spacingY = 52;
    let offsetX = 0;
    let offsetY = 0;

    // Pre-allocated typed buffers for zero-GC animation frames
    let px = new Float32Array(0);
    let py = new Float32Array(0);
    let energy = new Float32Array(0);

    // Smoothly interpolated pointer state
    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      strength: 0,
      active: false,
    };

    let visible = true;
    let rafId = 0;
    let startTime = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      spacingX = width < 640 ? 44 : width > 1600 ? 64 : 54;
      spacingY = Math.round(spacingX * 0.86);
      cols = Math.ceil(width / spacingX) + 3;
      rows = Math.ceil(height / spacingY) + 3;
      offsetX = (width - (cols - 1) * spacingX) * 0.5;
      offsetY = (height - (rows - 1) * spacingY) * 0.5;

      const total = cols * rows;
      px = new Float32Array(total);
      py = new Float32Array(total);
      energy = new Float32Array(total);
    };

    const drawFrame = (now) => {
      const t = (now - startTime) * 0.00055; // calm, deliberate tempo

      // Smooth cursor interpolation
      if (pointer.active) {
        if (pointer.x < -5000) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        } else {
          pointer.x += (pointer.tx - pointer.x) * 0.075;
          pointer.y += (pointer.ty - pointer.y) * 0.075;
        }
        pointer.strength += (1 - pointer.strength) * 0.06;
      } else {
        pointer.strength *= 0.94;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Deep obsidian base (#06070a)
      ctx.fillStyle = "#06070a";
      ctx.fillRect(0, 0, width, height);

      // 2. Discreet midnight blue atmospheric halo (#1e3a8a / #3b82f6 at very low opacity)
      const haloCx = width * 0.5 + Math.sin(t * 0.65) * width * 0.04;
      const haloCy = height * 0.48 + Math.cos(t * 0.5) * height * 0.03;
      const haloRadius = Math.max(width, height) * 0.62;
      const bgHalo = ctx.createRadialGradient(haloCx, haloCy, 0, haloCx, haloCy, haloRadius);
      bgHalo.addColorStop(0, "rgba(30, 58, 138, 0.22)");
      bgHalo.addColorStop(0.38, "rgba(59, 130, 246, 0.065)");
      bgHalo.addColorStop(0.75, "rgba(15, 23, 42, 0.04)");
      bgHalo.addColorStop(1, "rgba(6, 7, 10, 0)");
      ctx.fillStyle = bgHalo;
      ctx.fillRect(0, 0, width, height);

      // Subtle pointer aura when moving mouse
      if (pointer.strength > 0.02) {
        const pHalo = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          240
        );
        pHalo.addColorStop(0, `rgba(59, 130, 246, ${(0.11 * pointer.strength).toFixed(4)})`);
        pHalo.addColorStop(0.5, `rgba(30, 58, 138, ${(0.045 * pointer.strength).toFixed(4)})`);
        pHalo.addColorStop(1, "rgba(6, 7, 10, 0)");
        ctx.fillStyle = pHalo;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Compute undulating isometric/geometric grid points
      const influenceRadius = Math.min(width, height) * 0.34;
      const invInfluenceSq = 1 / (influenceRadius * influenceRadius);

      for (let r = 0; r < rows; r++) {
        const rowShift = (r & 1) * (spacingX * 0.5);
        const baseY = offsetY + r * spacingY;
        const rowOffset = r * cols;

        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacingX + rowShift - spacingX * 0.25;

          // Layered fluid wave elevation
          const w1 = Math.sin(baseX * 0.0062 + baseY * 0.0038 + t * 1.45);
          const w2 = Math.cos(baseX * 0.0034 - baseY * 0.0068 + t * 1.05);
          const wave = (w1 + w2) * 0.5;

          let dx = Math.cos(baseY * 0.006 + t) * 4.5 + wave * 6.5;
          let dy = wave * 11.5;

          // Slow ripple deflection around cursor
          let hoverGlow = 0;
          if (pointer.strength > 0.01) {
            const mx = baseX - pointer.x;
            const my = baseY - pointer.y;
            const d2 = mx * mx + my * my;
            if (d2 < influenceRadius * influenceRadius) {
              const falloff = Math.exp(-d2 * invInfluenceSq * 2.6) * pointer.strength;
              const dist = Math.sqrt(d2) || 1;
              const ripple = Math.sin(dist * 0.032 - t * 4.2) * 5.5;
              dx += (mx / dist) * falloff * 14;
              dy += (my / dist) * falloff * 14 + ripple * falloff;
              hoverGlow = falloff;
            }
          }

          const idx = rowOffset + c;
          px[idx] = baseX + dx;
          py[idx] = baseY + dy;

          // Combine wave crest energy + gentle edge vignette + pointer glow
          const vx = (baseX / width - 0.5) * 2;
          const vy = (baseY / height - 0.5) * 2;
          const vignette = Math.max(0.18, 1 - (vx * vx * 0.42 + vy * vy * 0.48));
          const crest = Math.max(0, wave * 0.5 + 0.5);
          energy[idx] = Math.min(1, (crest * 0.55 + hoverGlow * 0.95) * vignette);
        }
      }

      // 4. Draw fine geometric mesh lines (2 passes: base lattice + luminous wave ribbons)
      ctx.lineWidth = 0.85;
      ctx.strokeStyle = "rgba(59, 130, 246, 0.085)";
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const rowOffset = r * cols;
        const isOdd = (r & 1) === 1;
        for (let c = 0; c < cols; c++) {
          const i = rowOffset + c;
          const x1 = px[i];
          const y1 = py[i];

          // Horizontal link
          if (c + 1 < cols) {
            ctx.moveTo(x1, y1);
            ctx.lineTo(px[i + 1], py[i + 1]);
          }
          // Isometric diagonals to next row
          if (r + 1 < rows) {
            const nextRow = i + cols;
            ctx.moveTo(x1, y1);
            ctx.lineTo(px[nextRow], py[nextRow]);
            const diagCol = isOdd ? c + 1 : c - 1;
            if (diagCol >= 0 && diagCol < cols) {
              const j = (r + 1) * cols + diagCol;
              ctx.moveTo(x1, y1);
              ctx.lineTo(px[j], py[j]);
            }
          }
        }
      }
      ctx.stroke();

      // Luminous wave-crest & hover-activated topology traces
      ctx.lineWidth = 1.05;
      ctx.strokeStyle = "rgba(96, 165, 250, 0.24)";
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          const i = rowOffset + c;
          const e1 = energy[i];
          if (e1 < 0.48) continue;

          if (c + 1 < cols && energy[i + 1] > 0.48) {
            ctx.moveTo(px[i], py[i]);
            ctx.lineTo(px[i + 1], py[i + 1]);
          }
          if (r + 1 < rows && energy[i + cols] > 0.52) {
            ctx.moveTo(px[i], py[i]);
            ctx.lineTo(px[i + cols], py[i + cols]);
          }
        }
      }
      ctx.stroke();

      // 5. Draw subtle grid nodes (dots), brighter along luminous waves & cursor
      ctx.fillStyle = "rgba(148, 163, 184, 0.22)";
      ctx.beginPath();
      for (let i = 0; i < px.length; i++) {
        if (energy[i] < 0.46) {
          ctx.rect(px[i] - 0.9, py[i] - 0.9, 1.8, 1.8);
        }
      }
      ctx.fill();

      ctx.fillStyle = "rgba(96, 165, 250, 0.58)";
      ctx.beginPath();
      for (let i = 0; i < px.length; i++) {
        const e = energy[i];
        if (e >= 0.46 && e < 0.78) {
          ctx.moveTo(px[i] + 1.5, py[i]);
          ctx.arc(px[i], py[i], 1.5, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      ctx.fillStyle = "rgba(191, 219, 254, 0.88)";
      ctx.beginPath();
      for (let i = 0; i < px.length; i++) {
        if (energy[i] >= 0.78) {
          ctx.moveTo(px[i] + 2.1, py[i]);
          ctx.arc(px[i], py[i], 2.1, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const loop = (now) => {
      if (!visible) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const startLoop = () => {
      if (!rafId && visible) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame(performance.now());
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) startLoop();
      },
      { rootMargin: "120px 0px" }
    );
    visibilityObserver.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    resize();
    startLoop();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="network-field-container" aria-hidden="true">
      <canvas ref={canvasRef} className="network-field-canvas" />
    </div>
  );
};

export default NetworkFieldCanvas;
