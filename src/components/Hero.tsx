"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { socials } from "@/data/site";
import { Magnetic } from "./MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

const ROLES = {
  es: [
    { short: "Software", full: "Software Engineering · Full Stack", color: "#00d67d" },
    { short: "Data & BI", full: "Data Engineering & Fabric BI", color: "#ffe44d" },
    { short: "IA & ML", full: "Inteligencia Artificial & ML", color: "#8b6bff" },
    { short: "Cloud", full: "Cloud, Kubernetes & DevOps", color: "#00d67d" },
    { short: "Producto", full: "Producto Digital & Automatización", color: "#ffe44d" },
  ],
  en: [
    { short: "Software", full: "Software Engineering · Full Stack", color: "#00d67d" },
    { short: "Data & BI", full: "Data Engineering & Fabric BI", color: "#ffe44d" },
    { short: "AI & ML", full: "Artificial Intelligence & ML", color: "#8b6bff" },
    { short: "Cloud", full: "Cloud, Kubernetes & DevOps", color: "#00d67d" },
    { short: "Product", full: "Digital Product & Automation", color: "#ffe44d" },
  ],
};

export default function Hero() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [roleIndex, setRoleIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.es.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [isPaused]);

  const roles = ROLES[language];
  const currentRole = roles[roleIndex] ?? roles[0];

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-ink px-5 pt-20 pb-8 text-white sm:px-6 sm:pt-24 md:px-10 md:pt-28 md:pb-10"
    >
      {/* Ambient Indigo + Emerald radial glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 78% 46%, rgba(79, 27, 247, 0.24) 0%, rgba(17, 19, 26, 0.1) 42%, transparent 70%), radial-gradient(ellipse at 12% 88%, rgba(0, 214, 125, 0.14), transparent 48%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 0.75px, transparent 0.75px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          {/* Left column — Editorial typography & CTAs */}
          <div className="pt-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white/75"
            >
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
              </span>
              {isEn ? "Available for projects" : "Disponible para proyectos"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-[52px] font-bold leading-[0.86] tracking-[-0.06em] text-white sm:mt-6 sm:text-7xl lg:text-[7.2rem]"
            >
              Jose
              <br />
              Olan<span className="text-emerald">.</span>
            </motion.h1>

            {/* Rotating role strip (interactive selector) */}
            <div
              className="mt-5 sm:mt-6"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="flex min-h-[2rem] items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentRole.full}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-xl font-bold tracking-tight sm:text-2xl lg:text-[28px]"
                    style={{ color: currentRole.color }}
                  >
                    {currentRole.full}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label={isEn ? "Focus areas" : "Áreas de enfoque"}>
                {roles.map((r, i) => {
                  const active = i === roleIndex;
                  return (
                    <button
                      key={r.short}
                      type="button"
                      onClick={() => setRoleIndex(i)}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-white text-ink"
                          : "border border-white/15 bg-white/5 text-white/70 hover:border-emerald/50 hover:text-white"
                      }`}
                    >
                      {r.short}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/75 sm:text-base"
            >
              {isEn
                ? "I design and develop software connecting engineering, data, artificial intelligence and cloud infrastructure."
                : "Diseño y desarrollo software y sistemas que conectan datos, inteligencia artificial e infraestructura cloud."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Magnetic className="block w-full sm:inline-block sm:w-auto">
                <a
                  href="#proyectos"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3 font-mono text-xs font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-canary sm:w-auto"
                >
                  <span>{isEn ? "Explore my work" : "Explorar mi trabajo"}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>

              <a
                href="#contacto"
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-white/25 px-6 py-3 font-mono text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:text-emerald sm:w-auto"
              >
                {isEn ? "Let's talk" : "Hablemos"}
              </a>
            </motion.div>
          </div>

          {/* Right column — Editorial Studio Portrait Card (no fade/transparency on hover) */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[440px] px-1 sm:px-0 lg:ml-auto lg:mr-0"
          >
            {/* Floating Emerald Pill Top-Right */}
            <span className="absolute right-2 -top-2.5 z-20 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-emerald px-3 py-1 font-mono text-[10px] font-bold text-ink shadow-[2px_2px_0_#11131A] sm:right-4 sm:-top-3">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              4 Clouds · AI
            </span>

            <figure className="rounded-3xl border border-white/15 bg-white p-3 text-ink shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:-translate-y-1">
              {/* macOS Window Chrome Header */}
              <div className="flex items-center justify-between px-2 pb-2.5 pt-1">
                <div className="flex items-center gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
                  <span className="h-2.5 w-2.5 rounded-full bg-canary" />
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo" />
                </div>
                <span className="font-mono text-[11px] font-semibold text-muted">
                  {"//"} jose_olan.dev
                </span>
              </div>

              {/* Crisp Portrait */}
              <div className="relative aspect-[1.08] w-full overflow-hidden rounded-2xl border border-line bg-paper-2">
                <Image
                  src="/images/Jose_Olan.jpeg"
                  alt={isEn ? "Portrait of Jose Olan" : "Retrato de Jose Olan"}
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-center"
                />
              </div>

              {/* Caption Footer */}
              <figcaption className="flex items-center justify-between gap-3 px-2 pb-1 pt-3 font-mono text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-ink">
                  <span className="h-2 w-2 rounded-full bg-indigo" />
                  Full Stack · Cloud
                </span>
                <span className="text-muted">Tabasco, MX</span>
              </figcaption>
            </figure>

            {/* Floating Canary Badge Bottom-Left */}
            <span className="absolute -bottom-2.5 left-2 z-20 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-canary px-3.5 py-1 font-mono text-[10.5px] font-bold text-ink shadow-[2px_2px_0_#11131A] sm:-bottom-3 sm:-left-4">
              49+ Badges
            </span>
          </motion.div>
        </div>

        {/* Hero Footer Strip */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-5 font-mono text-xs text-white/65 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex items-center gap-5">
            {socials.slice(0, 2).map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-emerald"
              >
                {s.label} ↗
              </a>
            ))}
          </div>

          <span className="hidden sm:inline">
            {isEn ? "Tabasco, Mexico · Remote" : "Tabasco, México · Remoto"}
          </span>

          <a
            href="#proyectos"
            className="inline-flex items-center gap-2.5 font-bold text-emerald transition-opacity hover:opacity-85"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-emerald/45">
              ↓
            </span>
            <span>{isEn ? "Scroll to explore" : "Desplázate para explorar"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
