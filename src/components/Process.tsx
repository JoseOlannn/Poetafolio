"use client";

import { processData } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { useLanguage } from "@/context/LanguageContext";

const STEP_COLORS = ["#4f1bf7", "#00d67d", "#ffe44d", "#11131a", "#4f1bf7"];

const PRINCIPLES = {
  es: ["Código limpio", "Interfaces humanas", "Datos que cuentan historias", "Tecnología con propósito"],
  en: ["Clean code", "Human interfaces", "Data that tells stories", "Technology with purpose"],
};

export default function Process() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const process = processData[language];
  const principles = PRINCIPLES[language];

  return (
    <section id="proceso" className="scroll-mt-24 px-5 pt-4 pb-16 sm:px-6 md:pb-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          label={isEn ? "Method" : "Metodología"}
          title={isEn ? "How I work" : "Cómo trabajo"}
        />

        {/* Horizontal 5-Step Flow with Arrows */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {process.map((step, i) => {
            const color = STEP_COLORS[i % STEP_COLORS.length];
            return (
              <Reveal key={step.index} delay={i * 0.05}>
                <article className="relative pt-1">
                  <div className="mb-4 flex items-center gap-2" aria-hidden>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span className="h-px flex-1 bg-line" />
                    {i < process.length - 1 && (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="hidden shrink-0 text-indigo lg:block"
                      >
                        <path
                          d="M2.5 8H13M9.5 4.5L13 8L9.5 11.5"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>

                  <span className="font-mono text-xs font-bold text-indigo">{step.index}</span>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Principles Strip */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 font-mono text-xs font-bold text-ink/75">
            {principles.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-4">
                <span>{item}</span>
                {idx < principles.length - 1 && (
                  <span aria-hidden className="font-normal text-indigo">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
