"use client";

import { useState } from "react";
import { projectsData, type ProjectCategory } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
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

export default function Projects() {
  const { language } = useLanguage();
  const projects = projectsData[language];
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleProjects = projects
    .map((p, idx) => ({ project: p, masterIndex: idx }))
    .filter(({ project }) => activeFilter === "all" || project.category === activeFilter);

  return (
    <section id="proyectos" className="scroll-mt-24 border-y border-line/70 bg-paper-2/70 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            label={language === "en" ? "Featured projects" : "Proyectos destacados"}
            title={
              language === "en"
                ? "Products that connect software, data and people"
                : "Productos que conectan software, datos y personas"
            }
            intro={
              language === "en"
                ? "A selection of real products intersecting software engineering with data, AI and craftsmanship."
                : "Una selección de productos reales que cruzan la ingeniería de software con los datos, la IA y el diseño de producto."
            }
          />

          <span className="font-mono text-xs text-muted">
            {visibleProjects.length} {language === "en" ? "projects" : "proyectos"}
          </span>
        </div>

        {/* Filtros por categoría */}
        <div
          className="no-scrollbar -mx-5 mt-9 flex flex-nowrap items-center gap-5 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="tablist"
          aria-label={language === "en" ? "Filter projects by category" : "Filtrar proyectos por categoría"}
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
                onClick={() => setActiveFilter(f.value)}
                className={`relative shrink-0 pb-3 font-mono text-xs transition-colors ${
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

        <motion.div layout className="mt-10 flex flex-col gap-7 md:mt-12 md:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map(({ project, masterIndex }) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} index={masterIndex} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
