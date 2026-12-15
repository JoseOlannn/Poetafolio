"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function InteractiveBackground() {
  const wideGlowRef = useRef<HTMLDivElement>(null);
  const innerGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wide = wideGlowRef.current;
    const inner = innerGlowRef.current;
    if (!wide || !inner) return;

    let targetX = window.innerWidth * 0.55;
    let targetY = window.innerHeight * 0.35;
    let wideX = targetX;
    let wideY = targetY;
    let innerX = targetX;
    let innerY = targetY;
    let raf = 0;

    const tick = () => {
      wideX += (targetX - wideX) * 0.065;
      wideY += (targetY - wideY) * 0.065;
      innerX += (targetX - innerX) * 0.135;
      innerY += (targetY - innerY) * 0.135;

      wide.style.transform = `translate3d(${wideX - 390}px, ${wideY - 390}px, 0)`;
      inner.style.transform = `translate3d(${innerX - 180}px, ${innerY - 180}px, 0)`;

      const stillMoving =
        Math.abs(targetX - wideX) > 0.35 ||
        Math.abs(targetY - wideY) > 0.35 ||
        Math.abs(targetX - innerX) > 0.35 ||
        Math.abs(targetY - innerY) > 0.35;

      if (stillMoving) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden bg-paper"
    >
      {/* Lavado superior sutil en tonos del estudio */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% -10%, rgba(79, 27, 247, 0.08), rgba(0, 214, 125, 0.06) 45%, transparent 75%)",
        }}
      />

      {/* Capa 1: Gradiente amplio con inercia que sigue al cursor (Desktop) */}
      <div
        ref={wideGlowRef}
        className="absolute left-0 top-0 hidden h-[780px] w-[780px] rounded-full will-change-transform md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(79, 27, 247, 0.13) 0%, rgba(0, 214, 125, 0.11) 36%, rgba(255, 228, 77, 0.08) 58%, transparent 72%)",
          filter: "blur(34px)",
        }}
      />

      {/* Capa 2: Núcleo luminoso más ágil siguiendo al cursor (Desktop) */}
      <div
        ref={innerGlowRef}
        className="absolute left-0 top-0 hidden h-[360px] w-[360px] rounded-full will-change-transform md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 214, 125, 0.16) 0%, rgba(79, 27, 247, 0.09) 44%, transparent 70%)",
          filter: "blur(18px)",
        }}
      />

      {/* Gradiente respiratorio suave para móvil */}
      <motion.div
        className="absolute -top-20 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full md:hidden"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 214, 125, 0.14) 0%, rgba(79, 27, 247, 0.1) 48%, transparent 74%)",
          filter: "blur(36px)",
        }}
        animate={{ scale: [1, 1.12, 1], y: [0, 16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
