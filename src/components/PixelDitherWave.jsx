import React, { useEffect, useRef } from "react";

// Classic Bayer 4x4 ordered dithering matrix normalized to [0..1)
const BAYER_4X4 = new Float32Array([
  0 / 16,  8 / 16,  2 / 16, 10 / 16,
  12 / 16, 4 / 16, 14 / 16, 6 / 16,
  3 / 16, 11 / 16,  1 / 16, 9 / 16,
  15 / 16, 7 / 16, 13 / 16, 5 / 16,
]);

function hexToRgb(hex) {
  const clean = String(hex || "#3b82f6").replace("#", "");
  if (clean.length !== 6) return [59, 130, 246];
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return [59, 130, 246];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

/**
 * Chromatic Bayer 4x4 ordered pixel-dither ripple wave triggered on card click.
 * Zero idle cost: mounts only for the ~460ms wave transition.
 */
const PixelDitherWave = ({ origin, accent = "#3b82f6", duration = 460, onComplete }) => {
  const canvasRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    const width = Math.max(1, Math.round(parent?.clientWidth || 332));
    const height = Math.max(1, Math.round(parent?.clientHeight || 222));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onCompleteRef.current?.();
      return;
    }

    const ox = typeof origin?.x === "number" ? origin.x : width * 0.5;
    const oy = typeof origin?.y === "number" ? origin.y : height * 0.5;

    const farX = Math.max(ox, width - ox);
    const farY = Math.max(oy, height - oy);
    const maxRadius = Math.hypot(farX, farY) + 56;

    // Derive restrained cobalt-anchored technical palette
    const [ar, ag, ab] = hexToRgb(accent);
    const leadColor = `rgb(${clampByte(ar * 0.65 + 48)}, ${clampByte(ag * 0.78 + 56)}, ${clampByte(ab * 0.92 + 30)})`;
    const coreColor = `rgb(${clampByte(ar * 0.92 + 24)}, ${clampByte(ag * 0.92 + 24)}, ${clampByte(ab * 0.95 + 24)})`;
    const trailColor = `rgb(${clampByte(ar * 0.45 + 14)}, ${clampByte(ag * 0.55 + 28)}, ${clampByte(ab * 0.82 + 42)})`;
    const cyanFringe = `rgb(${clampByte(ar * 0.3 + 20)}, ${clampByte(ag * 0.48 + 42)}, ${clampByte(ab * 0.78 + 52)})`;
    const sparkColor = "rgb(241, 245, 249)";

    const STEP = 4;
    const DOT = 2.6;
    const cols = Math.ceil(width / STEP);
    const rows = Math.ceil(height / STEP);

    // Precompute cell distances from click origin once so every frame is pure arithmetic
    const cellCount = cols * rows;
    const dists = new Float32Array(cellCount);
    const bayers = new Float32Array(cellCount);
    let ptr = 0;
    for (let gy = 0; gy < rows; gy++) {
      const cy = gy * STEP + STEP * 0.5;
      const dy = cy - oy;
      const rowMask = (gy & 3) * 4;
      for (let gx = 0; gx < cols; gx++) {
        const cx = gx * STEP + STEP * 0.5;
        const dx = cx - ox;
        dists[ptr] = Math.hypot(dx, dy);
        bayers[ptr] = BAYER_4X4[rowMask + (gx & 3)];
        ptr++;
      }
    }

    // Pre-allocate typed coordinate buffers once per wave (zero GC allocations per frame)
    const maxPts = cellCount * 2;
    const leadPts = new Int16Array(maxPts);
    const corePts = new Int16Array(maxPts);
    const trailPts = new Int16Array(maxPts);
    const cyanPts = new Int16Array(maxPts);
    const sparkPts = new Int16Array(maxPts);

    let startTime = null;
    let rafId = 0;
    let finished = false;

    const drawFrame = (now) => {
      if (startTime === null) startTime = now;
      const elapsed = Math.max(0, now - startTime);
      const t = Math.min(1, elapsed / duration);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Smooth energetic wave expansion across the entire card
      const ease = 1 - Math.pow(1 - t, 1.8);
      const radius1 = ease * maxRadius;
      const radius2 = Math.max(0, (ease - 0.18) * maxRadius * 0.88);
      const band1 = 56 + ease * 32;
      const band2 = 34 + ease * 20;
      const invBand1Sq = 2.8 / (band1 * band1);
      const invBand2Sq = 3.2 / (band2 * band2);

      // Instant ignition, smooth dissolve at the end
      const fadeIn = t < 0.06 ? 0.35 + (t / 0.06) * 0.65 : 1;
      const fadeOut = t > 0.72 ? 1 - (t - 0.72) / 0.28 : 1;
      const env = fadeIn * fadeOut;

      let leadLen = 0;
      let coreLen = 0;
      let trailLen = 0;
      let cyanLen = 0;
      let sparkLen = 0;

      let idx = 0;
      for (let gy = 0; gy < rows; gy++) {
        const py = gy * STEP;
        for (let gx = 0; gx < cols; gx++) {
          const d = dists[idx];
          const bayer = bayers[idx];
          idx++;

          const diff1 = d - radius1;
          const diff2 = radius2 > 0 ? d - radius2 : 9999;
          if (Math.abs(diff1) > band1 * 1.5 && Math.abs(diff2) > band2 * 1.5) {
            continue;
          }

          const p1 = Math.exp(-diff1 * diff1 * invBand1Sq);
          const p2 = radius2 > 0 ? Math.exp(-diff2 * diff2 * invBand2Sq) * 0.58 : 0;

          // Spectral prism radial offsets along the Bayer wave crest
          const dLead = diff1 - 11;
          const dTrail = diff1 + 10;
          const dCyan = diff1 + 18;
          const iLead = (Math.exp(-dLead * dLead * invBand1Sq) + p2 * 0.65) * env;
          const iCore = (p1 + p2) * env;
          const iTrail = (Math.exp(-dTrail * dTrail * invBand1Sq) + p2 * 0.85) * env;
          const iCyan = (Math.exp(-dCyan * dCyan * invBand1Sq) * 0.85 + p2 * 0.55) * env;

          const px = gx * STEP;

          if (iCore > 0.88 && iCore * 0.96 > bayer) {
            sparkPts[sparkLen++] = px;
            sparkPts[sparkLen++] = py;
          } else if (iCore > bayer * 0.94 && iCore > 0.14) {
            corePts[coreLen++] = px;
            corePts[coreLen++] = py;
          } else if (iLead > iTrail && iLead > bayer * 0.88 && iLead > 0.11) {
            leadPts[leadLen++] = px;
            leadPts[leadLen++] = py;
          } else if (iTrail > iCyan && iTrail > bayer * 0.88 && iTrail > 0.11) {
            trailPts[trailLen++] = px;
            trailPts[trailLen++] = py;
          } else if (iCyan > bayer * 0.9 && iCyan > 0.11) {
            cyanPts[cyanLen++] = px;
            cyanPts[cyanLen++] = py;
          }
        }
      }

      if (cyanLen) {
        ctx.fillStyle = cyanFringe;
        for (let i = 0; i < cyanLen; i += 2) {
          ctx.fillRect(cyanPts[i], cyanPts[i + 1], DOT, DOT);
        }
      }
      if (trailLen) {
        ctx.fillStyle = trailColor;
        for (let i = 0; i < trailLen; i += 2) {
          ctx.fillRect(trailPts[i], trailPts[i + 1], DOT, DOT);
        }
      }
      if (leadLen) {
        ctx.fillStyle = leadColor;
        for (let i = 0; i < leadLen; i += 2) {
          ctx.fillRect(leadPts[i], leadPts[i + 1], DOT, DOT);
        }
      }
      if (coreLen) {
        ctx.fillStyle = coreColor;
        for (let i = 0; i < coreLen; i += 2) {
          ctx.fillRect(corePts[i], corePts[i + 1], DOT, DOT);
        }
      }
      if (sparkLen) {
        ctx.fillStyle = sparkColor;
        for (let i = 0; i < sparkLen; i += 2) {
          ctx.fillRect(sparkPts[i], sparkPts[i + 1], DOT, DOT);
        }
      }

      if (t < 1) {
        rafId = requestAnimationFrame(drawFrame);
      } else if (!finished) {
        finished = true;
        onCompleteRef.current?.();
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [origin, accent, duration]);

  return (
    <canvas
      ref={canvasRef}
      className="card-dither-wave-canvas"
      aria-hidden="true"
    />
  );
};

export default PixelDitherWave;
