"use client";

import { useState } from "react";
import { skillGroupsData } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import TechIcon from "./TechIcon";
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

        {/* Filtros por subrayado (scroll horizontal en móvil) */}
        <div
          className="no-scrollbar -mx-5 mt-10 flex flex-nowrap items-center gap-5 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
          role="tablist"
          aria-label={language === "en" ? "Filter stack by category" : "Filtrar stack por categoría"}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedIdx === null}
            onClick={() => setSelectedIdx(null)}
            className={`relative shrink-0 pb-3 font-mono text-xs transition-colors ${
              selectedIdx === null ? "font-semibold text-indigo" : "text-muted hover:text-ink"
            }`}
          >
            {language === "en" ? "All" : "Todos"}
            {selectedIdx === null && (
              <motion.span
                layoutId="stack-active-underline"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-x-0 bottom-0 h-[2px] bg-indigo"
              />
            )}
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
                className={`relative shrink-0 pb-3 font-mono text-xs transition-colors ${
                  active ? "font-semibold text-indigo" : "text-muted hover:text-ink"
                }`}
              >
                {group.title}
                {active && (
                  <motion.span
                    layoutId="stack-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-indigo"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Directorio abierto por filas con puntos de color y TechIcons */}
        <motion.div layout className="divide-y divide-line border-b border-line">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map(({ group, originalIndex }) => {
              const accent = GROUP_ACCENTS[originalIndex % GROUP_ACCENTS.length];
              return (
                <motion.div
                  key={group.title}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-4 py-7 md:grid-cols-[260px_1fr] md:items-start md:gap-8"
                >
                  <div className="flex items-baseline justify-between gap-4 md:block">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink/10"
                        style={{ backgroundColor: accent }}
                        aria-hidden
                      />
                      <span className="font-mono text-xs font-bold text-indigo">
                        {String(originalIndex + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                        {group.title}
                      </h3>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {group.skills.length} {language === "en" ? "technologies" : "tecnologías"}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <span key={s} className="chip">
                        <TechIcon name={s} className="h-3.5 w-3.5 shrink-0" />
                        <span>{s}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
