"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import SignatureLine from "./SignatureLine";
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
      <motion.div
        style={{ y: yParallax, opacity: opacityFade }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12"
      >
        {/* Columna izquierda */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          {/* Perfil compacto en móvil/tablet */}
          <div className="mb-6 flex items-center gap-3.5 border-b border-line pb-5 lg:hidden">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-emerald/60">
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

          {/* Título principal Space Grotesk con colores vibrantes */}
          <h1 className="font-display mt-2 lg:mt-5 text-[2.8rem] font-bold leading-[0.95] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[72px]">
            Jose <span className="text-indigo">Olan</span>
            <span className="text-emerald">.</span>
          </h1>

          {/* Subtitular */}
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

          {/* Rotador automático abierto y limpio (sin caja pesada) */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="mt-6 border-l-2 border-indigo pl-4"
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

            <div
              className="mt-2.5 flex flex-wrap items-center gap-3"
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
                    className={`relative pb-1 font-mono text-[11px] transition-colors ${
                      active ? "font-semibold text-indigo" : "text-muted hover:text-ink"
                    }`}
                  >
                    {role.short}
                    {active && (
                      <motion.span
                        layoutId="hero-role-underline"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-indigo"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Descripción con acentos vibrantes */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[18px]">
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

          {/* Tira limpia de tecnologías con iconos */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-muted transition-colors hover:text-ink"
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
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/90 px-7 py-3.5 font-mono text-sm font-medium text-ink backdrop-blur-sm transition-all duration-300 hover:border-indigo hover:text-indigo hover:shadow-[0_12px_24px_-14px_rgba(79,27,247,0.22)] sm:w-auto"
              >
                {language === "en" ? "Connect" : "Conectar"}
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Columna derecha: Retrato limpio sin barra macOS + acento esmeralda */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: imageY }}
          className="relative hidden lg:block"
        >
          <div
            aria-hidden
            className="absolute inset-0 mx-auto max-w-[400px] translate-x-3 translate-y-3 rounded-2xl border-2 border-emerald/70 bg-emerald/10"
          />

          <TiltCard className="relative mx-auto w-full max-w-[400px] rounded-2xl" maxTilt={4}>
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_28px_72px_-28px_rgba(17,19,26,0.28)] ring-1 ring-ink/8">
              <div className="group relative aspect-[4/4.2] w-full overflow-hidden">
                <Image
                  src="/images/Jose_Olan.jpeg"
                  alt="Jose Olan"
                  fill
                  priority
                  sizes="400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-60" />
              </div>

              <div className="flex items-center justify-between border-t border-line bg-white px-5 py-3.5 font-mono text-[11px] text-muted">
                <span className="inline-flex items-center gap-2 font-medium text-ink">
                  <span className="h-2 w-2 rounded-full bg-indigo" />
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
