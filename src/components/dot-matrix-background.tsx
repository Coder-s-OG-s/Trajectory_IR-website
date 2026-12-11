'use client';

import React, { useEffect, useRef } from 'react';

const ASCII_GLYPHS = ['·', '+', '×', '0', '1'] as const;

/**
 * Subtle Tech ASCII + Halftone Dot-Matrix + Vertical Harmonic Bar Background
 * Renders selective, breathing ASCII/dot-matrix clusters and soft vertical bars
 * with generous negative space so the 3D helix and cards remain the focal point.
 */
export function DotMatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    const draw = (timeMs: number) => {
      const t = reducedMotion ? 0 : timeMs * 0.00045;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Architectural Coordinate Grid & Orbital Trajectory Arcs
      const gridStep = width < 640 ? 96 : 128;
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.03)';
      ctx.lineWidth = 1;
      for (let gx = gridStep; gx < width; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = gridStep; gy < height; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Delicate concentric orbital trajectory rings around center
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseR = Math.min(width, height) * 0.32;

      ctx.strokeStyle = 'rgba(125, 211, 252, 0.065)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(226, 200, 145, 0.045)';
      ctx.setLineDash([2, 10]);
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 1.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Small orbiting trajectory nodes on the rings
      const nodeAngle1 = t * 0.45;
      const nodeAngle2 = -t * 0.35 + Math.PI * 0.75;
      ctx.fillStyle = 'rgba(186, 230, 253, 0.28)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(nodeAngle1) * baseR, cy + Math.sin(nodeAngle1) * baseR, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(226, 200, 145, 0.24)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(nodeAngle2) * (baseR * 1.28), cy + Math.sin(nodeAngle2) * (baseR * 1.28), 2, 0, Math.PI * 2);
      ctx.fill();

      // 2. Selective Tech ASCII & Halftone Dot-Matrix Clusters
      const spacing = width < 640 ? 18 : 16;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      const c1x = width * 0.18 + Math.sin(t * 0.75) * 24;
      const c1y = height * 0.3 + Math.cos(t * 0.65) * 20;
      const c2x = width * 0.82 + Math.cos(t * 0.6) * 24;
      const c2y = height * 0.72 + Math.sin(t * 0.8) * 20;
      const clusterRadius = Math.max(width, height) * 0.3;

      ctx.font = `500 ${width < 640 ? 9.5 : 10.5}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let r = 0; r < rows; r++) {
        const y = r * spacing;
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;

          const dx1 = x - c1x;
          const dy1 = y - c1y;
          const dist1 = Math.hypot(dx1, dy1);
          const ang1 = Math.atan2(dy1, dx1);
          const lobe1 =
            1 -
            dist1 /
              (clusterRadius *
                (0.7 + 0.22 * Math.sin(ang1 * 4 + t) + 0.1 * Math.cos(ang1 * 6 - t)));

          const dx2 = x - c2x;
          const dy2 = y - c2y;
          const dist2 = Math.hypot(dx2, dy2);
          const ang2 = Math.atan2(dy2, dx2);
          const lobe2 =
            1 -
            dist2 /
              (clusterRadius *
                (0.7 + 0.22 * Math.cos(ang2 * 4 - t) + 0.1 * Math.sin(ang2 * 5 + t)));

          const pdx = x - pointerX;
          const pdy = y - pointerY;
          const pDist = Math.hypot(pdx, pdy);
          const pointerBoost = pDist < 150 ? (1 - pDist / 150) * 0.35 : 0;

          const intensity = Math.max(lobe1, lobe2, 0) + pointerBoost;
          // Higher threshold keeps generous clean dark negative space
          if (intensity <= 0.24) continue;

          const clamped = Math.min((intensity - 0.24) / 0.76, 1);
          const isWarm = lobe2 > lobe1 && pointerBoost < 0.12;
          const alpha = 0.06 + clamped * (isWarm ? 0.18 : 0.21);

          ctx.fillStyle = isWarm
            ? `rgba(226, 200, 145, ${alpha.toFixed(3)})`
            : `rgba(186, 230, 253, ${alpha.toFixed(3)})`;

          const cellHash = ((c * 73856093) ^ (r * 19349663)) & 15;
          if (cellHash < 4 && clamped > 0.25) {
            const glyph = ASCII_GLYPHS[(cellHash + Math.floor(clamped * 3)) % ASCII_GLYPHS.length];
            ctx.fillText(glyph, x, y);
          } else {
            const dotR = 0.7 + clamped * 1.65;
            ctx.beginPath();
            ctx.arc(x, y, dotR, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 3. Minimal Corner Telemetry Ticks
      const padX = width < 640 ? 20 : 36;
      ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = 'rgba(186, 230, 253, 0.18)';
      ctx.textAlign = 'left';
      ctx.fillText('[01] TIR://SEMANTIC_LAYER', padX, 94);

      ctx.fillStyle = 'rgba(226, 200, 145, 0.16)';
      ctx.textAlign = 'right';
      ctx.fillText('SEAL // SHA-256 [02]', width - padX, height - 28);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (reducedMotion) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] w-full h-full"
    />
  );
}
