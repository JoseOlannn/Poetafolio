"use client";
import type { Project } from "@/data/projects";
import { Reveal } from "./SignatureLine";
import TechIcon from "./TechIcon";
import ProjectMascotScene from "./ProjectMascotScene";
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
            {/* Portada color-block editorial con mini-preview UI detallado */}
            <div
              className="relative flex min-h-[255px] items-center justify-center overflow-hidden border-b border-line px-5 pb-6 pt-14 sm:px-7 sm:pb-7 sm:pt-16 lg:min-h-[300px] lg:border-b-0 lg:border-r"
              style={{ backgroundColor: a.bg }}
            >
              <div className="project-cover-grid absolute inset-0 opacity-65" />

              {/* Pill superior izquierda */}
              <span
                className="absolute left-4 top-4 z-20 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest backdrop-blur-sm sm:left-5 sm:top-5"
                style={{
                  backgroundColor: a.fg === "#ffffff" ? "rgba(255,255,255,0.16)" : "rgba(17,19,26,0.1)",
                  color: a.fg,
                }}
              >
                {project.stack[0] ?? "Project"}
              </span>

              {/* Número índice discreto en esquina */}
              <span
                className="absolute right-4 top-4 z-20 font-display text-lg font-bold opacity-85 sm:right-5 sm:top-5"
                style={{ color: a.fg }}
              >
                {num}
              </span>

              {/* Escena animada estilo cómic bold-ink con mascota y personaje */}
              <ProjectMascotScene id={project.id} accent={project.accent} />

              {/* Forma geométrica sutil */}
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
                    transition={{ delay: i * 0.03, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: a.bg }} />
                    {f}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                {project.links.length > 0 ? (
                  <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
                    {project.links.map((link, i) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          i === 0
                            ? "group/btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs font-medium text-white transition-colors duration-300 hover:bg-indigo sm:w-auto"
                            : "group/btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 font-mono text-xs font-medium text-ink transition-colors duration-300 hover:border-indigo hover:text-indigo sm:w-auto"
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
