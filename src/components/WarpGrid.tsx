"use client";

import { useEffect, useRef } from "react";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";

type Props = {
  className?: string;
  variant?: "paper" | "dark";
  gridSize?: number;
  radius?: number;
  strength?: number;
};

type Ripple = {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
  speed: number;
};

type Orb = {
  nx: number;
  ny: number;
  r: number;
  vx: number;
  vy: number;
  fill: string;
  stroke: string;
  scale: number;
  delay: number;
};

export default function WarpGrid({
  className = "",
  variant = "paper",
  gridSize = 40,
  radius = 200,
  strength = 40,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useSafeReducedMotion();
  const mouse = useRef({ x: -9999, y: -9999, tx: -9999, ty: -9999 });

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let frame = 0;

    const isDark = variant === "dark";
    const lineColor = isDark ? "rgba(0, 214, 125, 0.1)" : "rgba(17, 19, 26, 0.075)";

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", resize);

    // Ondas circulares de entrada + clic
    const ripples: Ripple[] = [
      { x: w * 0.5, y: h * 0.48, r: 12, maxR: Math.max(w, h) * 0.52, alpha: 0.36, color: "0, 214, 125", speed: 4.8 },
      { x: w * 0.5, y: h * 0.48, r: 4, maxR: Math.max(w, h) * 0.45, alpha: 0.3, color: "79, 27, 247", speed: 3.9 },
      { x: w * 0.5, y: h * 0.48, r: 0, maxR: Math.max(w, h) * 0.38, alpha: 0.34, color: "255, 228, 77", speed: 3.1 },
    ];

    // Esferas circulares flotantes suaves sobre el fondo
    const orbs: Orb[] = [
      { nx: 0.12, ny: 0.22, r: 22, vx: 0.16, vy: 0.11, fill: "rgba(0, 214, 125, 0.14)", stroke: "rgba(0, 138, 82, 0.25)", scale: 0, delay: 4 },
      { nx: 0.88, ny: 0.24, r: 30, vx: -0.14, vy: 0.13, fill: "rgba(79, 27, 247, 0.11)", stroke: "rgba(79, 27, 247, 0.24)", scale: 0, delay: 10 },
      { nx: 0.48, ny: 0.16, r: 15, vx: 0.12, vy: -0.1, fill: "rgba(255, 228, 77, 0.28)", stroke: "rgba(156, 116, 0, 0.22)", scale: 0, delay: 16 },
      { nx: 0.22, ny: 0.78, r: 26, vx: 0.15, vy: -0.12, fill: "rgba(79, 27, 247, 0.09)", stroke: "rgba(79, 27, 247, 0.2)", scale: 0, delay: 20 },
      { nx: 0.82, ny: 0.76, r: 36, vx: -0.12, vy: -0.14, fill: "rgba(0, 214, 125, 0.12)", stroke: "rgba(0, 138, 82, 0.22)", scale: 0, delay: 24 },
      { nx: 0.56, ny: 0.84, r: 18, vx: -0.15, vy: 0.09, fill: "rgba(255, 228, 77, 0.24)", stroke: "rgba(156, 116, 0, 0.2)", scale: 0, delay: 28 },
    ];

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.tx = e.clientX - rect.left;
      mouse.current.ty = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.current.tx = -9999;
      mouse.current.ty = -9999;
    };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 8,
        maxR: 260,
        alpha: 0.4,
        color: ripples.length % 2 === 0 ? "0, 214, 125" : "79, 27, 247",
        speed: 4.5,
      });
    };

    const parent = canvas.parentElement;
    parent?.addEventListener("mousemove", onMove, { passive: true });
    parent?.addEventListener("mouseleave", onLeave);
    parent?.addEventListener("click", onClick);

    const onTouchMove = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const t = e.touches[0];
      if (!t) return;
      mouse.current.tx = t.clientX - rect.left;
      mouse.current.ty = t.clientY - rect.top;
    };
    parent?.addEventListener("touchmove", onTouchMove, { passive: true });

    const step = 14;
    const lerp = 0.09;

    const warp = (x: number, y: number, mx: number, my: number) => {
      const dx = x - mx;
      const dy = y - my;
      const dist = Math.hypot(dx, dy);
      if (dist > radius || dist < 0.1) return { x, y };
      const k = (1 - dist / radius) * strength;
      return { x: x + (dx / dist) * k, y: y + (dy / dist) * k };
    };

    const draw = () => {
      frame += 1;
      mouse.current.x += (mouse.current.tx - mouse.current.x) * lerp;
      mouse.current.y += (mouse.current.ty - mouse.current.y) * lerp;

      const mx = mouse.current.x;
      const my = mouse.current.y;
      const active = mx > -500 && my > -500;

      ctx.clearRect(0, 0, w, h);

      if (active) {
        const gr = ctx.createRadialGradient(mx, my, 0, mx, my, radius * 1.15);
        if (isDark) {
          gr.addColorStop(0, "rgba(0, 214, 125, 0.18)");
          gr.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          gr.addColorStop(0, "rgba(0, 214, 125, 0.13)");
          gr.addColorStop(0.55, "rgba(79, 27, 247, 0.05)");
          gr.addColorStop(1, "rgba(255, 255, 255, 0)");
        }
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(mx, my, radius * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = lineColor;

      const cols = Math.ceil(w / gridSize) + 1;
      const rows = Math.ceil(h / gridSize) + 1;
      const offX = (w % gridSize) / 2;
      const offY = (h % gridSize) / 2;

      for (let i = 0; i <= cols; i++) {
        const x0 = offX + i * gridSize;
        ctx.beginPath();
        let first = true;
        for (let y = -step; y <= h + step; y += step) {
          let px = x0;
          let py = y;
          if (active) {
            const wpos = warp(px, py, mx, my);
            px = wpos.x;
            py = wpos.y;
          }
          if (first) {
            ctx.moveTo(px, py);
            first = false;
          } else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      for (let j = 0; j <= rows; j++) {
        const y0 = offY + j * gridSize;
        ctx.beginPath();
        let first = true;
        for (let x = -step; x <= w + step; x += step) {
          let px = x;
          let py = y0;
          if (active) {
            const wpos = warp(px, py, mx, my);
            px = wpos.x;
            py = wpos.y;
          }
          if (first) {
            ctx.moveTo(px, py);
            first = false;
          } else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Ondas circulares al entrar o hacer clic
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.speed;
        const progress = rp.r / rp.maxR;
        const currentAlpha = Math.max(0, rp.alpha * (1 - progress));
        if (progress >= 1 || currentAlpha <= 0.005) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${rp.color}, ${currentAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Bolas circulares con entrada progresiva y reacción al cursor
      if (!isDark && w > 0 && h > 0) {
        for (const orb of orbs) {
          if (frame > orb.delay && orb.scale < 1) {
            orb.scale = Math.min(1, orb.scale + 0.04);
          }
          if (orb.scale <= 0) continue;

          orb.nx += orb.vx / Math.max(w, 600);
          orb.ny += orb.vy / Math.max(h, 600);
          if (orb.nx < 0.05 || orb.nx > 0.95) orb.vx *= -1;
          if (orb.ny < 0.08 || orb.ny > 0.92) orb.vy *= -1;

          let ox = orb.nx * w;
          let oy = orb.ny * h;
          if (active) {
            const wpos = warp(ox, oy, mx, my);
            ox = wpos.x;
            oy = wpos.y;
          }

          const easedScale = 1 - Math.pow(1 - orb.scale, 3);
          const rad = orb.r * easedScale;

          ctx.fillStyle = orb.fill;
          ctx.beginPath();
          ctx.arc(ox, oy, rad, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = orb.stroke;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // Acentos sutiles en intersecciones cercanas al cursor
      if (active && !isDark) {
        const minCol = Math.max(0, Math.floor((mx - radius - offX) / gridSize));
        const maxCol = Math.min(cols, Math.ceil((mx + radius - offX) / gridSize));
        const minRow = Math.max(0, Math.floor((my - radius - offY) / gridSize));
        const maxRow = Math.min(rows, Math.ceil((my + radius - offY) / gridSize));

        for (let i = minCol; i <= maxCol; i++) {
          for (let j = minRow; j <= maxRow; j++) {
            const gx = offX + i * gridSize;
            const gy = offY + j * gridSize;
            const dist = Math.hypot(gx - mx, gy - my);
            if (dist < radius * 0.85) {
              const intensity = 1 - dist / (radius * 0.85);
              const wpos = warp(gx, gy, mx, my);
              ctx.fillStyle =
                (i + j) % 2 === 0
                  ? `rgba(79, 27, 247, ${(intensity * 0.45).toFixed(3)})`
                  : `rgba(0, 138, 82, ${(intensity * 0.42).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(wpos.x, wpos.y, 1.5 + intensity * 1.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMove);
      parent?.removeEventListener("mouseleave", onLeave);
      parent?.removeEventListener("click", onClick);
      parent?.removeEventListener("touchmove", onTouchMove);
    };
  }, [reduce, variant, gridSize, radius, strength]);

  if (reduce) {
    return (
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${className}`}
        style={{
          backgroundImage:
            variant === "dark"
              ? `linear-gradient(rgba(0,214,125,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,214,125,0.08) 1px, transparent 1px)`
              : `linear-gradient(rgba(17,19,26,0.065) 1px, transparent 1px), linear-gradient(90deg, rgba(17,19,26,0.065) 1px, transparent 1px)`,
          backgroundSize: `${gridSize}px ${gridSize}px`,
        }}
      />
    );
  }

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`} />;
}
