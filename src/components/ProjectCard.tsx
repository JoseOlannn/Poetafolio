"use client";
import type { Project } from "@/data/projects";
import { Reveal } from "./SignatureLine";
import TechIcon from "./TechIcon";
import { SpotlightCard } from "./MotionPrimitives";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const ACCENTS: Record<
  Project["accent"],
  { bg: string; fg: string; shape: string; badgeBg: string; badgeText: string; textAccent: string }
> = {
  terra: {
    bg: "#4f1bf7",
    fg: "#ffffff",
    shape: "#ffe44d",
    badgeBg: "rgba(79, 27, 247, 0.09)",
    badgeText: "#4f1bf7",
    textAccent: "#4f1bf7",
  },
  sage: {
    bg: "#00d67d",
    fg: "#11131a",
    shape: "#4f1bf7",
    badgeBg: "rgba(0, 214, 125, 0.16)",
    badgeText: "#008a52",
    textAccent: "#008a52",
  },
  mustard: {
    bg: "#ffe44d",
    fg: "#11131a",
    shape: "#4f1bf7",
    badgeBg: "rgba(255, 228, 77, 0.35)",
    badgeText: "#11131a",
    textAccent: "#11131a",
  },
  ocean: {
    bg: "#11131a",
    fg: "#ffffff",
    shape: "#00d67d",
    badgeBg: "rgba(17, 19, 26, 0.08)",
    badgeText: "#11131a",
    textAccent: "#11131a",
  },
};

function ProjectVisual({ id }: { id: string }) {
  if (id === "dataspilot") {
    return (
      <div className="relative z-10 w-[230px] rounded-xl border border-white/25 bg-white/95 p-3.5 text-ink shadow-xl transition-transform duration-300 group-hover:scale-[1.03] sm:w-[255px]">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald" />
            <span className="font-mono text-[10px] font-bold">ERP · AI COPILOT</span>
          </div>
          <span className="rounded-full bg-emerald/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-deep">
            +34% ROI
          </span>
        </div>
        <div className="mt-3 flex h-16 items-end gap-2 px-1">
          {[45, 72, 58, 92, 80].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md transition-all duration-300 group-hover:brightness-110"
              style={{
                height: `${h}%`,
                backgroundColor: i === 3 ? "#00d67d" : i === 4 ? "#4f1bf7" : "#e2e6f0",
              }}
            />
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[9px] text-muted">
          <span>BI · CRM · INV</span>
          <span className="text-indigo font-semibold">LIVE SYNC</span>
        </div>
      </div>
    );
  }

  if (id === "raices") {
    return (
      <div className="relative z-10 w-[230px] rounded-xl border border-ink/15 bg-white/95 p-3.5 text-ink shadow-xl transition-transform duration-300 group-hover:scale-[1.03] sm:w-[255px]">
        <div className="relative h-20 overflow-hidden rounded-lg border border-line bg-paper-2 p-2">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />
          <span className="absolute left-7 top-5 flex h-3 w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo opacity-60" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-indigo ring-2 ring-white" />
          </span>
          <span className="absolute right-10 bottom-5 h-2.5 w-2.5 rounded-full bg-emerald ring-2 ring-white" />
          <span className="absolute left-1/2 top-9 h-2.5 w-2.5 rounded-full bg-canary ring-2 ring-ink/30" />
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[9px]">
          <span className="rounded-full bg-indigo/10 px-2 py-0.5 font-semibold text-indigo">GEO + FEED</span>
          <span className="text-muted">AI MODERATION</span>
        </div>
      </div>
    );
  }

  if (id === "mini-ml") {
    return (
      <div className="relative z-10 w-[230px] rounded-xl border border-ink/15 bg-white/95 p-3.5 text-ink shadow-xl transition-transform duration-300 group-hover:scale-[1.03] sm:w-[255px]">
        <div className="flex items-center justify-between font-mono text-[9px] font-bold">
          <span className="rounded bg-paper-2 px-1.5 py-0.5">DATA</span>
          <span className="text-indigo">→</span>
          <span className="rounded bg-indigo/10 px-1.5 py-0.5 text-indigo">TRAIN</span>
          <span className="text-indigo">→</span>
          <span className="rounded bg-emerald/20 px-1.5 py-0.5 text-emerald-deep">94.2%</span>
        </div>
        <svg viewBox="0 0 180 46" className="mt-3 h-12 w-full" fill="none" aria-hidden>
          <path
            d="M4 38 C 32 36, 48 16, 76 22 S 122 8, 176 6"
            stroke="#4f1bf7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="176" cy="6" r="3.5" fill="#00d67d" />
        </svg>
        <div className="mt-1 flex items-center justify-between font-mono text-[9px] text-muted">
          <span>scikit-learn</span>
          <span className="font-semibold text-ink">AI Explainer</span>
        </div>
      </div>
    );
  }

  if (id === "agenda") {
    return (
      <div className="relative z-10 w-[230px] rounded-xl border border-white/15 bg-white/95 p-3.5 text-ink shadow-xl transition-transform duration-300 group-hover:scale-[1.03] sm:w-[255px]">
        <div className="flex items-center justify-between font-mono text-[9px] font-bold text-muted">
          <span>SPRINT #12</span>
          <span className="rounded-full bg-indigo/10 px-2 py-0.5 text-indigo">SCRUM + KANBAN</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {[
            { title: "TODO", col: "#e2e6f0" },
            { title: "DOING", col: "#ffe44d" },
            { title: "DONE", col: "#00d67d" },
          ].map((col) => (
            <div key={col.title} className="rounded-lg bg-paper-2 p-1.5">
              <p className="font-mono text-[8px] font-bold text-muted">{col.title}</p>
              <div className="mt-1.5 h-3 rounded" style={{ backgroundColor: col.col }} />
              <div className="mt-1 h-2.5 w-3/4 rounded bg-white" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "wattio") {
    return (
      <div className="relative z-10 w-[210px] rounded-2xl border border-white/25 bg-white/95 p-3.5 text-ink shadow-xl transition-transform duration-300 group-hover:scale-[1.03] sm:w-[230px]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-ink">WATTIO MOBILE</span>
          <span className="rounded-full bg-emerald/20 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-deep">
            OFFLINE ✓
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 font-mono text-[9px]">
          <div className="flex justify-between rounded bg-paper-2 px-2 py-1">
            <span>Cableado THW</span>
            <span className="font-semibold">$1,240</span>
          </div>
          <div className="flex justify-between rounded bg-paper-2 px-2 py-1">
            <span>Centro de carga</span>
            <span className="font-semibold">$890</span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-line pt-2 font-mono text-[10px] font-bold text-indigo">
          <span>COTIZACIÓN</span>
          <span>SQLite Local</span>
        </div>
      </div>
    );
  }

  // wc-prediction
  return (
    <div className="relative z-10 w-[230px] rounded-xl border border-ink/15 bg-white/95 p-3.5 text-ink shadow-xl transition-transform duration-300 group-hover:scale-[1.03] sm:w-[255px]">
      <div className="flex items-center justify-between font-mono text-[9px] font-bold">
        <span>WIN PROBABILITY</span>
        <span className="rounded-full bg-indigo/10 px-2 py-0.5 text-indigo">60–70% ACC</span>
      </div>
      <div className="mt-3 flex h-3.5 w-full overflow-hidden rounded-full bg-paper-2">
        <div className="h-full bg-indigo transition-all duration-500 group-hover:w-[72%]" style={{ width: "68%" }} />
        <div className="h-full flex-1 bg-emerald" />
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[10px] font-bold">
        <span className="text-indigo">TEAM A · 68%</span>
        <span className="text-emerald-deep">TEAM B · 32%</span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const a = ACCENTS[project.accent];
  const num = String(index + 1).padStart(2, "0");
  const { language } = useLanguage();

  return (
    <Reveal>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        <SpotlightCard
          className={`group overflow-hidden rounded-2xl bg-white transition-shadow duration-300 hover:shadow-[0_24px_54px_-26px_rgba(17,19,26,0.22)] ${
            index === 0 ? "border-2 shadow-md" : "border border-line"
          }`}
          style={index === 0 ? { borderColor: a.bg } : undefined}
        >
          <div className="grid gap-0 lg:grid-cols-[5fr_7fr]">
            {/* Portada color-block editorial con mini-preview UI interactivo */}
            <div
              className="relative flex min-h-[205px] items-center justify-center overflow-hidden border-b border-line p-6 lg:min-h-[260px] lg:border-b-0 lg:border-r"
              style={{ backgroundColor: a.bg }}
            >
              <div className="project-cover-grid absolute inset-0 opacity-65" />

              {/* Pill superior izquierda */}
              <span
                className="absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest backdrop-blur-sm sm:left-5 sm:top-5"
                style={{
                  backgroundColor: a.fg === "#ffffff" ? "rgba(255,255,255,0.16)" : "rgba(17,19,26,0.1)",
                  color: a.fg,
                }}
              >
                {project.stack[0] ?? "Project"}
              </span>

              {/* Número índice discreto en esquina */}
              <span
                className="absolute right-4 top-4 font-display text-lg font-bold opacity-85 sm:right-5 sm:top-5"
                style={{ color: a.fg }}
              >
                {num}
              </span>

              {/* Mini-preview UI por proyecto */}
              <ProjectVisual id={project.id} />

              {/* Formas geométricas sutiles */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -bottom-6 -right-6 h-20 w-20 rounded-full border-2"
                style={{ borderColor: a.shape, opacity: 0.45 }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
              />
            </div>

            {/* Contenido del proyecto */}
            <div className="flex flex-col p-5 sm:p-8 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {index === 0 && (
                    <span
                      className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
                      style={{ backgroundColor: a.badgeBg, color: a.badgeText }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: a.badgeText }} />
                      {language === "en" ? "Featured Project" : "Proyecto Destacado"}
                    </span>
                  )}
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: a.textAccent }}>
                    {project.subtitle}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-ink">
                    {project.name}
                  </h3>
                </div>
                <span
                  className="mt-1 h-3 w-3 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                  style={{ backgroundColor: a.bg }}
                  aria-hidden
                />
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">{project.description}</p>

              {/* Stack con iconos */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span key={t} className="chip">
                    <TechIcon name={t} className="h-3.5 w-3.5 shrink-0" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {project.features.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.035, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: a.bg }} />
                    {f}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                {project.links.length > 0 ? (
                  <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto sm:gap-x-6">
                    {project.links.map((link, i) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          i === 0
                            ? "group/btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs font-medium text-white transition-colors duration-300 hover:bg-indigo sm:w-auto"
                            : "inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-indigo"
                        }
                      >
                        {link.label}
                        <span className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-muted/60" />
                    {language === "en" ? "Private / In active development" : "Proyecto privado / En desarrollo"}
                  </span>
                )}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.article>
    </Reveal>
  );
}
