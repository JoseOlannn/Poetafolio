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
        <div className="mt-10 grid border-y border-line lg:grid-cols-[0.78fr_1.22fr] lg:gap-8">
          {/* Left Domain List */}
          <div
            className="flex flex-col py-2 lg:py-3"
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
                  className={`flex items-center justify-between gap-3 border-b border-line/70 py-4 pr-3 text-left transition-colors last:border-b-0 cursor-pointer ${
                    isActive ? "text-indigo" : "text-ink/80 hover:text-ink"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full transition-transform ${
                        isActive ? "scale-125" : "border border-muted/50 bg-transparent"
                      }`}
                      style={isActive ? { backgroundColor: dot } : undefined}
                      aria-hidden
                    />
                    <span className="font-display text-sm font-bold sm:text-[15px]">{group.title}</span>
                  </div>
                  <span className={`font-mono text-[11px] font-semibold ${isActive ? "text-indigo" : "text-muted"}`}>
                    {group.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Dark Interactive Showcase Panel */}
          <div className="relative flex min-h-[330px] flex-col justify-center overflow-hidden bg-ink p-7 text-white sm:p-10">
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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                aria-live="polite"
                className="relative z-10"
              >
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
