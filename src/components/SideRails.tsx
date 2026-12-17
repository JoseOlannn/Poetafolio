"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { socials } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const CHAPTERS = {
  es: [
    { id: "inicio", index: "00", label: "Inicio" },
    { id: "proyectos", index: "01", label: "Proyectos" },
    { id: "sobre-mi", index: "02", label: "Sobre mí" },
    { id: "servicios", index: "02", label: "Especialidades" },
    { id: "trayectoria", index: "03", label: "Experiencia" },
    { id: "infocod", index: "03", label: "Infocod" },
    { id: "stack", index: "04", label: "Stack" },
    { id: "proceso", index: "04", label: "Proceso" },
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
    { id: "proceso", index: "04", label: "Process" },
    { id: "certificaciones", index: "05", label: "Credentials" },
    { id: "contacto", index: "06", label: "Contact" },
  ],
} as const;

function SocialSvg({ label }: { label: string }) {
  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2ZM.5 22.5V9h5v13.5H.5ZM9 9h4.8v1.85h.07c.67-1.2 2.3-2.47 4.73-2.47C24 8.38 24 12 24 15.06V22.5h-5v-6.63c0-1.58-.03-3.62-2.2-3.62-2.2 0-2.54 1.72-2.54 3.5v6.75H9V9Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function SideRails() {
  const { language } = useLanguage();
  const [activeId, setActiveId] = useState<string>("inicio");
  const chapters = CHAPTERS[language];

  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids = CHAPTERS.es.map((c) => c.id);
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

  const currentIdx = chapters.findIndex((c) => c.id === activeId);
  const displayIdx = String(Math.max(1, currentIdx === -1 ? 1 : currentIdx + 1)).padStart(2, "0");
  const totalIdx = String(chapters.length).padStart(2, "0");
  const onDark = activeId === "inicio" || activeId === "contacto";

  const capsuleStyle = onDark
    ? "border-white/15 bg-ink/80 text-white/75 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.6)]"
    : "border-line/90 bg-white/88 text-muted shadow-[0_12px_28px_-16px_rgba(17,19,26,0.2)]";

  const tooltipStyle = onDark
    ? "border-white/20 bg-ink text-white"
    : "border-line bg-white text-ink";

  return (
    <>
      {/* Lateral izquierdo en cápsula adaptativa */}
      <aside
        aria-label={language === "en" ? "Quick social links" : "Redes sociales"}
        className={`fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border px-2 py-3.5 backdrop-blur-md transition-colors duration-300 min-[1440px]:flex 2xl:left-6 ${capsuleStyle}`}
      >
        <div className="flex flex-col items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className={`group relative flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200 ${
                onDark ? "text-white/75 hover:bg-white/10 hover:text-emerald" : "text-muted hover:bg-indigo/8 hover:text-indigo"
              }`}
            >
              <SocialSvg label={s.label} />
              <span
                className={`pointer-events-none absolute left-9 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium opacity-0 shadow-sm transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100 ${tooltipStyle}`}
              >
                {s.label}
              </span>
            </a>
          ))}
        </div>

        <span className={`h-6 w-px ${onDark ? "bg-white/15" : "bg-line"}`} aria-hidden />

        <span
          className={`[writing-mode:vertical-rl] rotate-180 select-none font-mono text-[9.5px] tracking-[0.22em] ${
            onDark ? "text-white/55" : "text-muted/80"
          }`}
        >
          JOSE_OLAN.DEV
        </span>
      </aside>

      {/* Lateral derecho en cápsula adaptativa */}
      <aside
        aria-label={language === "en" ? "Section navigation" : "Navegación por secciones"}
        className={`fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border px-2 py-3.5 backdrop-blur-md transition-colors duration-300 min-[1440px]:flex 2xl:right-6 ${capsuleStyle}`}
      >
        <span className={`font-mono text-[10px] font-bold tabular-nums ${onDark ? "text-emerald" : "text-indigo"}`}>
          {displayIdx}/{totalIdx}
        </span>

        <div className="flex flex-col items-center gap-2 py-0.5">
          {chapters.map((c) => {
            const active = c.id === activeId;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                aria-label={`${c.index} ${c.label}`}
                className="group relative flex h-3.5 w-3.5 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    active
                      ? onDark
                        ? "h-2.5 w-2.5 bg-emerald ring-2 ring-emerald/35"
                        : "h-2.5 w-2.5 bg-indigo ring-2 ring-emerald/60"
                      : onDark
                        ? "h-1.5 w-1.5 bg-white/35 group-hover:scale-125 group-hover:bg-emerald"
                        : "h-1.5 w-1.5 bg-muted/40 group-hover:scale-125 group-hover:bg-indigo"
                  }`}
                />
                <span
                  className={`pointer-events-none absolute right-7 flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium opacity-0 shadow-sm transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100 ${tooltipStyle}`}
                >
                  <span className={onDark ? "font-bold text-emerald" : "font-bold text-indigo"}>{c.index}</span>
                  <span>{c.label}</span>
                </span>
              </a>
            );
          })}
        </div>

        <div
          className={`relative h-12 w-[2px] overflow-hidden rounded-full ${onDark ? "bg-white/15" : "bg-line"}`}
          aria-hidden
        >
          <motion.div
            className="h-full w-full origin-top bg-gradient-to-b from-emerald via-indigo to-canary"
            style={{ scaleY }}
          />
        </div>
      </aside>
    </>
  );
}
