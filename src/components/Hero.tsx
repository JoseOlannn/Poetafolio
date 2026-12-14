"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import SignatureLine from "./SignatureLine";
import WarpGrid from "./WarpGrid";
import TechIcon from "./TechIcon";
import { Magnetic, TiltCard } from "./MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

const ROLES = {
  es: [
    { short: "Backend", full: "Backend & System Design", color: "#4f1bf7" },
    { short: "Datos & BI", full: "Data Science & Business Intelligence", color: "#008a52" },
    { short: "Cloud", full: "Cloud Computing & DevOps", color: "#0284c7" },
    { short: "IA & ML", full: "AI & Machine Learning", color: "#4f1bf7" },
  ],
  en: [
    { short: "Backend", full: "Backend & System Design", color: "#4f1bf7" },
    { short: "Data & BI", full: "Data Science & Business Intelligence", color: "#008a52" },
    { short: "Cloud", full: "Cloud Computing & DevOps", color: "#0284c7" },
    { short: "IA & ML", full: "AI & Machine Learning", color: "#4f1bf7" },
  ],
};

const CORE_STACK = ["TypeScript", "Next.js", "Python", "NestJS", "PostgreSQL", "Docker", "AWS"];

export default function Hero() {
  const { language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.es.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [isPaused]);

  const roles = ROLES[language];
  const currentRole = roles[roleIndex] ?? roles[0];

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative flex min-h-[100dvh] items-center overflow-hidden px-5 pt-24 pb-14 sm:px-6 md:px-10 md:pt-28 md:pb-20"
    >
      {/* Cuadrícula blanca reactiva al puntero + esferas/anillos circulares */}
      <WarpGrid variant="paper" gridSize={40} radius={210} strength={42} className="opacity-90" />

      <motion.div
        style={{ y: yParallax, opacity: opacityFade }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10"
      >
        {/* Columna izquierda */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          {/* Tarjeta compacta de perfil solo para móvil/tablet */}
          <div className="mb-6 flex items-center gap-3.5 rounded-2xl border border-line bg-white/95 p-3 shadow-xs backdrop-blur-sm lg:hidden">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line">
              <Image
                src="/images/Jose_Olan.jpeg"
                alt="Jose Olan"
                fill
                priority
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-deep" />
                </span>
                <span className="truncate font-mono text-[11px] font-semibold text-emerald-deep">
                  {language === "en" ? "Available for projects" : "Disponible para proyectos"}
                </span>
              </div>
              <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                Full Stack · Data &amp; Cloud · Tabasco, MX
              </p>
            </div>
          </div>

          {/* Status badge en desktop */}
          <div className="hidden lg:flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald/40 bg-emerald/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-deep">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-deep" />
              </span>
              {language === "en" ? "Available for projects" : "Disponible para proyectos"}
            </span>
            <span className="font-mono text-xs text-muted">
              <span className="text-indigo">{"//"}</span> jose_olan.dev
            </span>
          </div>

          {/* Título principal moderno Space Grotesk */}
          <h1 className="font-display mt-2 lg:mt-5 text-[2.75rem] font-bold leading-[0.95] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[72px]">
            Jose <span className="text-indigo">Olan</span>
            <span className="text-emerald">.</span>
          </h1>

          {/* Subtitular limpio y moderno */}
          <p className="mt-3.5 font-display text-lg font-semibold tracking-tight text-ink sm:text-2xl">
            {language === "en" ? (
              <>
                Engineering partner <span className="text-indigo">in the digital ecosystem</span>
              </>
            ) : (
              <>
                Aliado de ingeniería <span className="text-indigo">en el ecosistema digital</span>
              </>
            )}
          </p>

          {/* Rotador automático + selector manual de las 4 áreas */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="mt-5 max-w-full rounded-2xl border border-line bg-white/95 p-3.5 shadow-xs backdrop-blur-sm sm:inline-flex sm:flex-col"
          >
            <div className="flex min-h-[26px] items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-300"
                style={{ backgroundColor: currentRole.color }}
              />
              <div className="min-w-0 flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentRole.full}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-1.5 font-mono text-xs font-semibold text-ink sm:text-[13px]"
                  >
                    <span className="leading-snug text-ink">{currentRole.full}</span>
                    <motion.span
                      aria-hidden
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.9, repeat: Infinity }}
                      className="inline-block h-3.5 w-[2px] shrink-0 bg-indigo"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Pills interactivos para cambiar de área al instante */}
            <div
              className="mt-2.5 flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label={language === "en" ? "Areas of expertise" : "Áreas de especialidad"}
            >
              {roles.map((role, idx) => {
                const active = idx === roleIndex;
                return (
                  <button
                    key={role.short}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRoleIndex(idx)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-all sm:text-[11px] ${
                      active
                        ? "bg-ink text-white shadow-xs"
                        : "bg-paper-2 text-muted hover:bg-indigo/10 hover:text-indigo"
                    }`}
                  >
                    {role.short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Descripción */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[18px]">
            {language === "en" ? (
              <>
                Full Stack Developer. Building solutions with{" "}
                <span className="rounded bg-canary/70 px-1.5 py-0.5 font-medium text-ink">code</span>,{" "}
                <span className="font-medium text-ink underline decoration-emerald decoration-2 underline-offset-4">
                  data
                </span>
                , <span className="font-semibold text-indigo">design</span> and purpose.
              </>
            ) : (
              <>
                Full Stack Developer. Construyendo soluciones con{" "}
                <span className="rounded bg-canary/70 px-1.5 py-0.5 font-medium text-ink">código</span>,{" "}
                <span className="font-medium text-ink underline decoration-emerald decoration-2 underline-offset-4">
                  datos
                </span>
                , <span className="font-semibold text-indigo">diseño</span> y propósito.
              </>
            )}
          </p>

          {/* Tira rápida de tecnologías con iconos */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-2.5 py-1 font-mono text-[11px] font-medium text-ink shadow-[0_2px_8px_-6px_rgba(17,19,26,0.2)]"
              >
                <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <div className="mt-6 max-w-xl">
            <SignatureLine />
          </div>

          {/* CTAs adaptables */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#proyectos"
                className="group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 font-mono text-sm font-medium text-white shadow-[0_14px_30px_-14px_rgba(17,19,26,0.55)] transition-all duration-300 hover:bg-indigo hover:shadow-[0_16px_32px_-12px_rgba(79,27,247,0.45)] sm:w-auto"
              >
                <span>{language === "en" ? "View projects" : "Ver proyectos"}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#contacto"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-7 py-3.5 font-mono text-sm font-medium text-ink transition-all duration-300 hover:border-indigo hover:text-indigo hover:shadow-[0_12px_24px_-14px_rgba(79,27,247,0.22)] sm:w-auto"
              >
                {language === "en" ? "Connect" : "Conectar"}
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Columna derecha: Ventana 3D limpia sin stickers encima */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: imageY }}
          className="relative hidden lg:block"
        >
          <div
            aria-hidden
            className="absolute inset-0 mx-auto max-w-[440px] translate-x-3 translate-y-3 rounded-[26px] border-2 border-emerald/70 bg-emerald/10"
          />

          <TiltCard className="relative mx-auto w-full max-w-[440px] rounded-[24px]">
            <div className="relative flex aspect-[4/3.4] w-full flex-col rounded-[24px] border border-line bg-white p-5 shadow-[0_24px_64px_-24px_rgba(17,19,26,0.2)]">
              <div className="flex items-center gap-1.5 border-b border-line pb-4">
                <span className="h-3 w-3 rounded-full bg-emerald" />
                <span className="h-3 w-3 rounded-full bg-canary border border-ink/15" />
                <span className="h-3 w-3 rounded-full bg-indigo" />
                <span className="ml-auto font-mono text-xs text-muted">jose_olan.dev</span>
              </div>

              <div className="group relative mt-5 flex-1 w-full overflow-hidden rounded-xl border border-line">
                <Image
                  src="/images/Jose_Olan.jpeg"
                  alt="Jose Olan"
                  fill
                  priority
                  sizes="440px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-60" />
              </div>

              <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-muted">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-2.5 py-1 text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo" />
                  Full Stack · Cloud
                </span>
                <span>Tabasco, MX</span>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll inferior */}
      <motion.a
        href="#sobre-mi"
        aria-label={language === "en" ? "Scroll down" : "Desplazar hacia abajo"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-indigo md:flex"
      >
        <span>Scroll</span>
        <span className="relative h-7 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-emerald to-indigo"
            animate={{ y: [-12, 28] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
