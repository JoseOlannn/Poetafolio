"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import { navLinksData } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";
import { Magnetic } from "./MotionPrimitives";

const SECTION_META = {
  es: [
    { id: "inicio", index: "00", label: "Inicio" },
    { id: "proyectos", index: "01", label: "Proyectos" },
    { id: "sobre-mi", index: "02", label: "Sobre mí" },
    { id: "servicios", index: "02", label: "Especialidades" },
    { id: "trayectoria", index: "03", label: "Experiencia" },
    { id: "infocod", index: "03", label: "Infocod" },
    { id: "stack", index: "04", label: "Stack" },
    { id: "proceso", index: "04", label: "Cómo trabajo" },
    { id: "certificaciones", index: "05", label: "Credenciales" },
    { id: "contacto", index: "06", label: "Contacto" },
  ],
  en: [
    { id: "inicio", index: "00", label: "Home" },
    { id: "proyectos", index: "01", label: "Projects" },
    { id: "sobre-mi", index: "02", label: "About" },
    { id: "servicios", index: "02", label: "Focus" },
    { id: "trayectoria", index: "03", label: "Experience" },
    { id: "infocod", index: "03", label: "Infocod" },
    { id: "stack", index: "04", label: "Stack" },
    { id: "proceso", index: "04", label: "How I work" },
    { id: "certificaciones", index: "05", label: "Credentials" },
    { id: "contacto", index: "06", label: "Contact" },
  ],
} as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("inicio");
  const reduce = useSafeReducedMotion();
  const { language, toggleLanguage } = useLanguage();
  const navLinks = navLinksData[language];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const ids = SECTION_META.es.map((s) => s.id);
    let raf = 0;

    const updateActive = () => {
      raf = 0;
      const threshold = window.innerHeight * 0.42;
      let current = ids[0] ?? "inicio";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(updateActive);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const onHero = !scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "bg-white/90 backdrop-blur-md border-b border-line shadow-[0_6px_24px_-18px_rgba(17,19,26,0.12)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-emerald via-indigo to-canary"
          style={{ scaleX: reduce ? 1 : scaleX }}
        />

        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 md:px-10">
          <a
            href="#inicio"
            onClick={() => setOpen(false)}
            className={`group inline-flex min-h-[44px] items-center gap-2 font-mono text-sm tracking-tight transition-colors ${
              onHero ? "text-white" : "text-ink"
            }`}
          >
            <span className="inline-block h-2 w-2 rounded-full bg-emerald transition-transform duration-300 group-hover:scale-125" />
            <span>
              <span
                className={`transition-colors ${
                  onHero ? "text-white/55 group-hover:text-emerald" : "text-muted group-hover:text-indigo"
                }`}
              >
                {"//"}
              </span>{" "}
              jose_olan
              <span className={onHero ? "text-emerald" : "text-indigo"}>.dev</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-2">
            <div
              className={`mr-4 flex items-center gap-1 rounded-full border p-1 backdrop-blur-sm transition-colors ${
                onHero ? "border-white/15 bg-white/8" : "border-line/80 bg-white/85"
              }`}
            >
              {navLinks.map((l) => {
                const isActive = `#${activeId}` === l.href;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-[12px] transition-colors ${
                      onHero
                        ? isActive
                          ? "text-white font-semibold"
                          : "text-white/75 hover:text-white"
                        : isActive
                          ? "text-indigo font-medium"
                          : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className={`absolute inset-0 rounded-full border ${
                          onHero ? "bg-white/15 border-white/25" : "bg-indigo/8 border-indigo/20"
                        }`}
                      />
                    )}
                    <span className="relative z-10">{l.label}</span>
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish"}
              className={`relative flex items-center gap-1 rounded-full border p-1 font-mono text-[11px] transition-colors ${
                onHero
                  ? "border-white/20 bg-white/10 text-white/75 hover:border-emerald/50"
                  : "border-line bg-white text-muted hover:border-indigo/30"
              }`}
            >
              {(["es", "en"] as const).map((lang) => {
                const active = language === lang;
                return (
                  <span
                    key={lang}
                    className={`relative z-10 rounded-full px-2 py-0.5 uppercase tracking-wider transition-colors ${
                      active
                        ? "text-ink font-bold"
                        : onHero
                          ? "text-white/75"
                          : "text-muted/70"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-canary"
                      />
                    )}
                    {lang}
                  </span>
                );
              })}
            </button>

            <Magnetic strength={5}>
              <a
                href="#contacto"
                className={`ml-2 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[12px] font-medium transition-colors duration-300 ${
                  onHero
                    ? "bg-emerald text-ink font-bold hover:bg-canary"
                    : "bg-ink text-white hover:bg-indigo"
                }`}
              >
                <span>{language === "en" ? "Connect" : "Conectar"}</span>
                <span aria-hidden>↗</span>
              </a>
            </Magnetic>
          </div>

          {/* Controles rápidos móvil (Idioma + Menú) */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === "es" ? "Cambiar idioma a inglés" : "Switch language to Spanish"}
              className={`inline-flex min-h-[40px] items-center rounded-full border px-3 font-mono text-[11px] font-bold uppercase transition-colors ${
                onHero
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-line bg-white text-ink"
              }`}
            >
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-canary border border-ink/20" />
              {language}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={language === "en" ? "Open menu" : "Abrir menú"}
              aria-expanded={open}
              className={`flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded-xl border p-2 transition-colors ${
                onHero
                  ? "border-white/25 bg-white/10"
                  : "border-line bg-white/90"
              }`}
            >
              <span
                className={`block h-0.5 w-5 transition-transform duration-300 ${
                  onHero ? "bg-white" : "bg-ink"
                } ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 transition-opacity duration-300 ${
                  onHero ? "bg-white" : "bg-ink"
                } ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 transition-transform duration-300 ${
                  onHero ? "bg-white" : "bg-ink"
                } ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-line bg-white/98 backdrop-blur-md px-5 py-6"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((l, idx) => {
                  const isActive = `#${activeId}` === l.href;
                  return (
                    <motion.a
                      key={l.href}
                      href={l.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.25 }}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 font-mono text-sm transition-colors ${
                        isActive
                          ? "bg-indigo/8 font-semibold text-indigo"
                          : "text-ink active:bg-paper-2"
                      }`}
                    >
                      <span>{l.label}</span>
                      <span className="text-xs text-muted">0{idx + 1}</span>
                    </motion.a>
                  );
                })}

                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="mt-3 flex min-h-[48px] items-center justify-center rounded-full bg-ink px-4 py-3 font-mono text-sm font-medium text-white transition-colors hover:bg-indigo"
                >
                  {language === "en" ? "Connect ↗" : "Conectar ↗"}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Botón compacto "Subir" en Móvil tras hacer scroll */}
      <AnimatePresence>
        {scrolled && !open && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            aria-label={language === "en" ? "Back to top" : "Volver arriba"}
            className="flex lg:hidden fixed bottom-4 right-4 z-40 h-11 w-11 items-center justify-center rounded-full border border-line bg-white/95 font-mono text-sm font-bold text-ink shadow-lg backdrop-blur-md active:scale-95"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
