"use client";

import { useState } from "react";
import { skillGroupsData } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import TechIcon from "./TechIcon";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const ACCENT_DOTS = ["#4f1bf7", "#00d67d", "#ffe44d", "#11131a", "#4f1bf7", "#00d67d"];

export default function Stack() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const skillGroups = skillGroupsData[language];
  const [activeIdx, setActiveIdx] = useState(0);

  const safeIdx = Math.min(activeIdx, Math.max(0, skillGroups.length - 1));
  const currentGroup = skillGroups[safeIdx] ?? skillGroups[0];

  return (
    <section id="stack" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          label="Stack"
          title={isEn ? "Tools & Methods" : "Herramientas y métodos"}
          intro={
            isEn
              ? "Choose a domain to explore the technologies, architectures and tools behind every product."
              : "Selecciona un área para explorar las tecnologías y conocimientos que forman parte de mi trabajo."
          }
        />

        {/* 2-Column Interactive Stack Selector + Dark Showcase */}
        <div className="mt-10 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-8 lg:border-y lg:border-line">
          {/* Domain Selector (Horizontal Pills on Mobile, Editorial Rows on Desktop) */}
          <div
            className="no-scrollbar -mx-5 flex flex-nowrap gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:py-3"
            role="tablist"
            aria-label={isEn ? "Technical domains" : "Áreas técnicas"}
          >
            {skillGroups.map((group, i) => {
              const isActive = i === safeIdx;
              const dot = ACCENT_DOTS[i % ACCENT_DOTS.length];
              return (
                <button
                  key={group.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(i)}
                  className={`flex min-h-[42px] shrink-0 items-center justify-between gap-2.5 rounded-full border px-3.5 py-2 text-left transition-colors cursor-pointer lg:min-h-0 lg:w-full lg:shrink lg:gap-3 lg:rounded-none lg:border-0 lg:border-b lg:border-line/70 lg:bg-transparent lg:px-0 lg:py-4 lg:pr-3 lg:last:border-b-0 ${
                    isActive
                      ? "border-ink bg-ink text-white lg:text-indigo"
                      : "border-line bg-white text-ink/80 hover:border-indigo/40 hover:text-ink lg:text-ink/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5 lg:gap-3">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition-transform ${
                        isActive ? "scale-125" : "border border-muted/50 bg-transparent"
                      }`}
                      style={isActive ? { backgroundColor: dot } : undefined}
                      aria-hidden
                    />
                    <span className="whitespace-nowrap font-display text-xs font-bold sm:text-sm lg:whitespace-normal lg:text-[15px]">
                      {group.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isActive ? "text-emerald lg:text-indigo" : "text-muted"
                    }`}
                  >
                    {group.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Dark Interactive Showcase Panel */}
          <div className="relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-2xl bg-ink p-6 text-white sm:min-h-[400px] sm:p-10 lg:min-h-[468px] lg:rounded-none">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage: "radial-gradient(rgba(0, 214, 125, 0.28) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                maskImage: "linear-gradient(to bottom right, transparent, #000)",
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentGroup.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                aria-live="polite"
                className="relative z-10 flex h-full flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-emerald sm:text-4xl">
                    {currentGroup.title}
                  </h3>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {currentGroup.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 font-mono text-xs font-medium text-white/90 transition-colors hover:border-emerald/60 hover:bg-white/14"
                      >
                        <TechIcon name={skill} className="h-3.5 w-3.5 shrink-0" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
                  {currentGroup.skills.length} {isEn ? "items in domain" : "elementos en el área"}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
