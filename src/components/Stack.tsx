"use client";

import { useState } from "react";
import { skillGroupsData } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import TechIcon from "./TechIcon";
import { SpotlightCard } from "./MotionPrimitives";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const GROUP_ACCENTS = ["#4f1bf7", "#00d67d", "#ffe44d", "#11131a", "#4f1bf7", "#00d67d"];

export default function Stack() {
  const { language } = useLanguage();
  const skillGroups = skillGroupsData[language];
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const visibleGroups =
    selectedIdx === null
      ? skillGroups.map((g, idx) => ({ group: g, originalIndex: idx }))
      : skillGroups[selectedIdx]
        ? [{ group: skillGroups[selectedIdx], originalIndex: selectedIdx }]
        : skillGroups.map((g, idx) => ({ group: g, originalIndex: idx }));

  return (
    <section id="stack" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          label={language === "en" ? "My stack" : "Mi stack"}
          title={
            language === "en"
              ? "Tools that turn ideas into solutions"
              : "Herramientas que convierten ideas en soluciones"
          }
          intro={
            language === "en"
              ? "A stack that connects software, data, AI and infrastructure. No noise, just what I use to ship."
              : "Un stack que conecta software, datos, inteligencia artificial e infraestructura. Sin ruido, solo lo que uso para shippear."
          }
        />

        {/* Filtros interactivos: scroll horizontal limpio en móvil, wrap en desktop */}
        <div
          className="no-scrollbar -mx-5 mt-10 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label={language === "en" ? "Filter stack by category" : "Filtrar stack por categoría"}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedIdx === null}
            onClick={() => setSelectedIdx(null)}
            className={`relative min-h-[40px] shrink-0 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
              selectedIdx === null
                ? "border-ink bg-ink text-white"
                : "border-line bg-white text-muted hover:border-indigo/40 hover:text-ink"
            }`}
          >
            {language === "en" ? "All" : "Todos"}
          </button>

          {skillGroups.map((group, idx) => {
            const active = selectedIdx === idx;
            return (
              <button
                key={group.title}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIdx(active ? null : idx)}
                className={`relative min-h-[40px] shrink-0 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-indigo text-indigo font-semibold"
                    : "border-line bg-white text-muted hover:border-indigo/40 hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="stack-active-filter"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-indigo/8"
                  />
                )}
                {group.title}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map(({ group, originalIndex }) => {
              const accent = GROUP_ACCENTS[originalIndex % GROUP_ACCENTS.length];
              return (
                <motion.div
                  key={group.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="h-full"
                >
                  <SpotlightCard className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors duration-300 hover:border-ink/20 hover:shadow-[0_18px_42px_-26px_rgba(17,19,26,0.2)] sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink/10"
                          style={{ backgroundColor: accent }}
                          aria-hidden
                        />
                        <h3 className="font-display text-[16px] font-bold leading-tight tracking-tight text-ink">
                          {group.title}
                        </h3>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-bold text-indigo/75">
                        {String(originalIndex + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <span
                      aria-hidden
                      className="mt-4 block h-px w-full bg-line transition-colors duration-300 group-hover:bg-indigo/30"
                    />

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {group.skills.map((s) => (
                        <span
                          key={s}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-2/85 px-2.5 py-1.5 font-mono text-[11px] font-medium leading-none tracking-tight text-ink/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo/40 hover:bg-white hover:text-indigo"
                        >
                          <TechIcon name={s} className="h-3.5 w-3.5 shrink-0" />
                          <span>{s}</span>
                        </span>
                      ))}
                    </div>

                    <span className="mt-auto pt-5 font-mono text-xs text-muted/75">
                      {group.skills.length} {language === "en" ? "technologies" : "tecnologías"}
                    </span>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
