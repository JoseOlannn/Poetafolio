"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const AMBIENT_CIRCLES = [
  {
    className: "left-[6%] top-[12%] h-36 w-36 sm:h-52 sm:w-52 bg-emerald/12 border border-emerald/25",
    delay: 0.05,
    floatY: [-10, 10, -10],
    floatX: [-6, 6, -6],
    duration: 9,
  },
  {
    className: "right-[8%] top-[16%] h-28 w-28 sm:h-44 sm:w-44 bg-indigo/10 border border-indigo/20",
    delay: 0.18,
    floatY: [10, -12, 10],
    floatX: [6, -6, 6],
    duration: 10,
  },
  {
    className: "left-[14%] bottom-[14%] h-24 w-24 sm:h-36 sm:w-36 bg-canary/25 border border-canary/45",
    delay: 0.3,
    floatY: [-8, 12, -8],
    floatX: [5, -5, 5],
    duration: 11,
  },
  {
    className: "right-[14%] bottom-[12%] h-40 w-40 sm:h-56 sm:w-56 border border-emerald/25 bg-transparent",
    delay: 0.42,
    floatY: [8, -10, 8],
    floatX: [-5, 5, -5],
    duration: 12,
  },
];

export default function InteractiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let raf = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;

    const update = () => {
      raf = 0;
      el.style.setProperty("--mx", `${targetX}px`);
      el.style.setProperty("--my", `${targetY}px`);
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden bg-paper"
    >
      {/* Cuadrícula arquitectónica blanca visible en móvil (32px) y web (40px) */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(17, 19, 26, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(17, 19, 26, 0.055) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(17, 19, 26, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(17, 19, 26, 0.055) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Cuadrícula iluminada en Índigo alrededor del cursor (Desktop) */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(79, 27, 247, 0.16) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(79, 27, 247, 0.16) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(360px circle at var(--mx, 50%) var(--my, 30%), black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 30%), black 0%, transparent 75%)",
        }}
      />

      {/* Esferas y anillos circulares que emergen suavemente al entrar */}
      {AMBIENT_CIRCLES.map((circle, idx) => (
        <motion.div
          key={idx}
          initial={{ scale: 0.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: circle.delay, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute rounded-full ${circle.className}`}
        >
          <motion.div
            className="h-full w-full rounded-full"
            animate={{ y: circle.floatY, x: circle.floatX }}
            transition={{ duration: circle.duration, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      ))}

      {/* Resplandor suave siguiendo puntero (Desktop) */}
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          background:
            "radial-gradient(640px circle at var(--mx, 50%) var(--my, 30%), rgba(0, 214, 125, 0.08), rgba(79, 27, 247, 0.04) 40%, transparent 70%)",
        }}
      />
    </div>
  );
}
