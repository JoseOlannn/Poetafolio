"use client";

import { useEffect, useRef, useState } from "react";
import { projectsData, type Project, type ProjectCategory } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import TechIcon from "./TechIcon";
import ProjectMascotScene from "./ProjectMascotScene";
import ProjectDetailModal from "./ProjectDetailModal";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; es: string; en: string }[] = [
  { value: "all", es: "Todos", en: "All" },
  { value: "fullstack", es: "Full Stack", en: "Full Stack" },
  { value: "ai-ml", es: "IA & ML", en: "AI & ML" },
  { value: "devtools", es: "DevTools & Harness", en: "DevTools & Harness" },
  { value: "mobile", es: "Mobile", en: "Mobile" },
];

const STAGE_ACCENTS: Record<Project["accent"], { bg: string; fg: string }> = {
  terra: { bg: "#4f1bf7", fg: "#ffffff" },
  sage: { bg: "#00d67d", fg: "#11131a" },
  mustard: { bg: "#ffe44d", fg: "#11131a" },
  ocean: { bg: "#11131a", fg: "#ffffff" },
};

export default function Projects() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const projects = projectsData[language];

  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [activeVisibleIdx, setActiveVisibleIdx] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLElement | null)[]>([]);

  const visibleProjects = projects
    .map((p, masterIndex) => ({ project: p, masterIndex }))
    .filter(({ project }) => activeFilter === "all" || project.category === activeFilter);

  const safeVisibleIdx = Math.min(activeVisibleIdx, Math.max(0, visibleProjects.length - 1));
  const activeEntry = visibleProjects[safeVisibleIdx] ?? {
    project: projects[0],
    masterIndex: 0,
  };
  const stageAccent = STAGE_ACCENTS[activeEntry.project.accent];

  useEffect(() => {
    let pending = false;

    const updateClosest = () => {
      pending = false;
      const focus = window.innerHeight * (window.innerWidth <= 1024 ? 0.65 : 0.46);
      let closest = 0;
      let minDist = Infinity;

      for (let i = 0; i < visibleProjects.length; i++) {
        const el = chapterRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height * 0.45;
        const dist = Math.abs(center - focus);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }

      setActiveVisibleIdx((prev) => (prev === closest ? prev : closest));
    };

    const onScroll = () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(updateClosest);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [visibleProjects.length]);

  const jumpToVisible = (idx: number) => {
    if (visibleProjects.length === 0) return;
    const next = Math.max(0, Math.min(visibleProjects.length - 1, idx));
    setActiveVisibleIdx(next);
    const targetList = window.innerWidth >= 1024 ? chapterRefs.current : mobileCardRefs.current;
    const el = targetList[next];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFilterChange = (val: FilterValue) => {
    setActiveFilter(val);
    setActiveVisibleIdx(0);
  };

  const currentCounter = String(safeVisibleIdx + 1).padStart(2, "0");
  const totalCounter = String(visibleProjects.length).padStart(2, "0");
  const progressPct =
    visibleProjects.length > 0 ? ((safeVisibleIdx + 1) / visibleProjects.length) * 100 : 100;

  return (
    <section
      id="proyectos"
      className="scroll-mt-24 border-b border-line/70 bg-paper px-5 py-16 sm:px-6 md:py-24 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header row + quick project jump select */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="01"
            label={isEn ? "Selected work" : "Trabajo seleccionado"}
            title={isEn ? "From idea to system." : "De la idea al sistema."}
            intro={
              isEn
                ? "Nine software, data and AI projects. Scroll through their architecture or pick a project."
                : "Nueve proyectos reales de software, datos e IA. Desplázate por sus soluciones o elige uno directamente."
            }
          />

          <div className="flex flex-col gap-1.5 sm:min-w-[260px]">
            <label htmlFor="project-jump" className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
              {isEn ? "Jump to project" : "Ir a un proyecto"}
            </label>
            <select
              id="project-jump"
              value={safeVisibleIdx}
              onChange={(e) => jumpToVisible(Number(e.target.value))}
              className="min-h-[42px] rounded-xl border border-line bg-white px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors focus:border-indigo focus:outline-none"
            >
              {visibleProjects.map(({ project }, i) => (
                <option key={project.id} value={i}>
                  {String(i + 1).padStart(2, "0")} — {project.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar -mx-5 mt-9 flex flex-nowrap items-center gap-5 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="tablist"
          aria-label={isEn ? "Filter projects by category" : "Filtrar proyectos por categoría"}
        >
          {FILTERS.map((f) => {
            const active = activeFilter === f.value;
            const count =
              f.value === "all"
                ? projects.length
                : projects.filter((p) => p.category === f.value).length;
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(f.value)}
                className={`relative shrink-0 pb-3 font-mono text-xs transition-colors cursor-pointer ${
                  active ? "font-semibold text-indigo" : "text-muted hover:text-ink"
                }`}
              >
                <span>{f[language]}</span>
                <span className="ml-1.5 text-[10px] opacity-60">{count}</span>
                {active && (
                  <motion.span
                    layoutId="project-filter-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-indigo"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Vertical Cards (each project keeps its own animated scene above details) */}
        <div className="mt-8 flex flex-col gap-6 lg:hidden">
          {visibleProjects.map(({ project }, i) => {
            const accent = STAGE_ACCENTS[project.accent] ?? STAGE_ACCENTS.terra;
            const numLabel = String(i + 1).padStart(2, "0");

            return (
              <article
                key={`mobile-${project.id}`}
                ref={(el) => {
                  mobileCardRefs.current[i] = el;
                }}
                id={`trabajo-m-${project.id}`}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_14px_38px_-22px_rgba(17,19,26,0.22)]"
              >
                {/* Color-Block Animated Mascot Header */}
                <div
                  className="relative flex min-h-[250px] flex-col justify-between overflow-hidden"
                  style={{ backgroundColor: accent.bg }}
                >
                  <div className="project-cover-grid absolute inset-0 opacity-65" />

                  <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3.5">
                    <span
                      className="rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm"
                      style={{
                        backgroundColor:
                          accent.fg === "#ffffff" ? "rgba(255,255,255,0.16)" : "rgba(17,19,26,0.1)",
                        color: accent.fg,
                      }}
                    >
                      {project.stack[0] ?? "Project"}
                    </span>
                    <span
                      className="font-mono text-xs font-bold tabular-nums opacity-90"
                      style={{ color: accent.fg }}
                    >
                      {numLabel} / {totalCounter}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-4">
                    <ProjectMascotScene id={project.id} accent={project.accent} />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-indigo">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-tight text-ink">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span key={tech} className="chip">
                        <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="chip text-muted">+{project.stack.length - 5}</span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.links.length > 0 ? (
                        project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1 border-b border-indigo pb-0.5 font-mono text-xs font-bold text-indigo"
                          >
                            {link.label} ↗
                          </a>
                        ))
                      ) : (
                        <span className="font-mono text-xs text-muted">
                          {isEn ? "Private · In development" : "Privado · En desarrollo"}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/20 bg-paper-2 px-4 py-2 font-mono text-xs font-bold text-ink transition-colors hover:border-indigo hover:text-indigo cursor-pointer"
                    >
                      <span>{isEn ? "See details" : "Ver detalles"}</span>
                      <span aria-hidden="true" className="text-indigo">+</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop 2-Column Sticky Scrollytelling Story Layout */}
        <div className="relative mt-10 hidden items-start gap-8 lg:grid lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          {/* Left Column — Sticky Color-Block Animated Mascot Stage */}
          <div className="group sticky top-[74px] z-20 flex flex-col overflow-hidden rounded-3xl border border-line bg-ink shadow-[0_24px_56px_-24px_rgba(17,19,26,0.38)] lg:top-[max(6.25rem,calc(50vh-265px))]">
            {/* Upper Vibrant Color-Block Scene with Animated Mascots & Characters */}
            <div
              className="relative flex h-[320px] flex-col justify-between overflow-hidden transition-colors duration-500 sm:h-[360px] lg:h-[425px]"
              style={{ backgroundColor: stageAccent.bg }}
            >
              <div className="project-cover-grid absolute inset-0 opacity-65" />

              {/* Top pills */}
              <div className="relative z-20 flex items-center justify-between gap-3 px-5 pt-4">
                <span
                  className="rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm"
                  style={{
                    backgroundColor: stageAccent.fg === "#ffffff" ? "rgba(255,255,255,0.16)" : "rgba(17,19,26,0.1)",
                    color: stageAccent.fg,
                  }}
                >
                  {activeEntry.project.stack[0] ?? "Project"}
                </span>

                <span
                  className="font-mono text-xs font-bold tabular-nums opacity-90"
                  style={{ color: stageAccent.fg }}
                >
                  {currentCounter} / {totalCounter}
                </span>
              </div>

              {/* Animated Bold-Ink Mascot Scene */}
              <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-4 sm:px-6 sm:py-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEntry.project.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex w-full justify-center"
                  >
                    <ProjectMascotScene
                      id={activeEntry.project.id}
                      accent={activeEntry.project.accent}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Stage Bottom Obsidian Caption + Stepper */}
            <div className="relative z-10 flex items-end justify-between gap-4 bg-ink px-5 py-4 text-white">
              <div className="min-w-0">
                <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald">
                  {activeEntry.project.subtitle}
                </p>
                <h3 className="mt-0.5 truncate font-display text-lg font-bold tracking-tight text-white sm:text-2xl">
                  {activeEntry.project.name}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToVisible(safeVisibleIdx - 1)}
                  disabled={safeVisibleIdx === 0}
                  aria-label={isEn ? "Previous project" : "Proyecto anterior"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm text-white transition-colors hover:border-emerald hover:bg-emerald hover:text-ink disabled:opacity-35 cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => jumpToVisible(safeVisibleIdx + 1)}
                  disabled={safeVisibleIdx >= visibleProjects.length - 1}
                  aria-label={isEn ? "Next project" : "Siguiente proyecto"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm text-white transition-colors hover:border-emerald hover:bg-emerald hover:text-ink disabled:opacity-35 cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>

            {/* Bottom Progress Indicator */}
            <div className="relative z-10 h-[3px] w-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-indigo via-emerald to-canary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Right Column — Synchronized Chapters */}
          <div className="min-w-0">
            {visibleProjects.map(({ project }, i) => {
              const isActive = i === safeVisibleIdx;
              const numLabel = String(i + 1).padStart(2, "0");

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    chapterRefs.current[i] = el;
                  }}
                  id={`trabajo-${project.id}`}
                  className={`scroll-mt-32 border-t border-line py-9 transition-opacity duration-300 first:border-t-0 first:pt-2 last:border-b lg:flex lg:min-h-[450px] lg:flex-col lg:justify-center lg:py-12 ${
                    isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-display text-4xl font-bold leading-none tracking-tight transition-colors ${
                        isActive ? "text-indigo" : "text-line"
                      }`}
                    >
                      {numLabel}
                    </span>
                    <span className="max-w-[240px] text-right font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-bold leading-[1.02] tracking-tight text-ink sm:text-4xl lg:text-[46px]">
                    {project.name}
                  </h3>

                  <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                    {project.description}
                  </p>

                  {/* Tech Chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span key={tech} className="chip">
                        <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="chip text-muted">+{project.stack.length - 6}</span>
                    )}
                  </div>

                  {/* Actions Row */}
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    {project.links.length > 0 ? (
                      project.links.map((link, linkIdx) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            linkIdx === 0
                              ? "inline-flex min-h-[40px] items-center gap-1.5 border-b-2 border-indigo pb-1 font-mono text-xs font-bold text-indigo transition-colors hover:border-ink hover:text-ink"
                              : "inline-flex min-h-[40px] items-center gap-1.5 border-b border-line pb-1 font-mono text-xs font-semibold text-muted transition-colors hover:border-indigo hover:text-indigo"
                          }
                        >
                          {link.label} ↗
                        </a>
                      ))
                    ) : (
                      <span className="font-mono text-xs text-muted">
                        {isEn ? "Private · In development" : "Privado · En desarrollo"}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-2 border-b border-ink/40 pb-1 font-mono text-xs font-bold text-ink transition-colors hover:border-indigo hover:text-indigo cursor-pointer"
                    >
                      <span>{isEn ? "See details" : "Ver detalles"}</span>
                      <strong aria-hidden="true" className="text-base leading-none text-indigo">
                        +
                      </strong>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ProjectDetailModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
