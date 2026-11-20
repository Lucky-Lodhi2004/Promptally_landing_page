"use client";

import React, { useEffect, useRef } from "react";

const GLYPHS = ["·", "-", "+", "=", "%", "@", "#"];

/**
 * Interactive saffron ASCII dot-matrix ripple backdrop matching the subtle
 * cursor-reactive glyph aura along the hero edges in the reference video.
 */
export function AsciiRippleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let width = 0;
    let height = 0;
    const cell = 18;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height;
    };

    const onPointerLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 11px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      const t = time * 0.0012;

      // Two gentle ambient focal points on the left & right flanks when cursor is idle
      const leftAmbientX = width * 0.12 + Math.sin(t * 0.7) * 26;
      const leftAmbientY = height * 0.44 + Math.cos(t * 0.55) * 32;
      const rightAmbientX = width * 0.88 + Math.cos(t * 0.65) * 26;
      const rightAmbientY = height * 0.54 + Math.sin(t * 0.5) * 32;

      for (let r = 0; r < rows; r++) {
        const y = r * cell + cell / 2;
        for (let c = 0; c < cols; c++) {
          const x = c * cell + cell / 2;

          // Keep center hero copy crisp and clear
          const centerDistX = Math.abs(x - width / 2) / (width * 0.5);
          const edgeMask = Math.max(0, Math.min(1, (centerDistX - 0.34) / 0.35));

          let energy = 0;

          // Ambient soft flank waves
          const dLeft = Math.hypot(x - leftAmbientX, y - leftAmbientY);
          const dRight = Math.hypot(x - rightAmbientX, y - rightAmbientY);
          const ambient =
            Math.max(0, 1 - dLeft / 180) * 0.55 + Math.max(0, 1 - dRight / 180) * 0.55;
          energy = Math.max(energy, ambient * edgeMask);

          // Interactive cursor ripple
          if (mouse.active) {
            const dMouse = Math.hypot(x - mouse.x, y - mouse.y);
            if (dMouse < 155) {
              const cursorBoost = (1 - dMouse / 155) ** 1.35;
              energy = Math.max(energy, cursorBoost * 0.95);
            }
          }

          if (energy < 0.06) continue;

          const wave = (Math.sin(c * 0.35 + r * 0.25 - t * 2.2) + 1) * 0.5;
          const level = Math.min(1, energy * (0.65 + wave * 0.45));
          const glyphIndex = Math.min(
            GLYPHS.length - 1,
            Math.floor(level * GLYPHS.length)
          );

          // Warm saffron palette (#f4b56a -> #f28c28 -> #d66f0f)
          const alpha = Math.min(0.62, level * 0.6);
          ctx.fillStyle =
            level > 0.68
              ? `rgba(214, 111, 15, ${alpha})`
              : level > 0.38
              ? `rgba(242, 140, 40, ${alpha})`
              : `rgba(244, 181, 106, ${alpha * 0.9})`;

          ctx.fillText(GLYPHS[glyphIndex], x, y);
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

