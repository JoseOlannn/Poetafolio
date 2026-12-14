"use client";
import { useRef, useState } from "react";
import { processData } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./SignatureLine";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const STEP_COLORS = ["#4f1bf7", "#008a52", "#9c7400", "#11131a", "#4f1bf7"];
const BAR_COLORS = ["#4f1bf7", "#00d67d", "#ffe44d", "#11131a", "#4f1bf7"];

export default function Process() {
  const { language } = useLanguage();
  const process = processData[language];
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 85%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="proceso" className="scroll-mt-24 border-y border-line/70 bg-paper-2/70 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          label={language === "en" ? "How I work" : "Cómo trabajo"}
          title={language === "en" ? "A method, not an accident" : "Un método, no un accidente"}
          intro={
            language === "en"
              ? "Every project goes through the same disciplined journey, from problem to production."
              : "Cada proyecto atraviesa el mismo recorrido disciplinado, del problema a la producción."
          }
        />

        <div ref={gridRef} className="relative mt-12 overflow-hidden rounded-2xl border border-line bg-white shadow-xs md:mt-14">
          {/* Barra de progreso vinculada al scroll */}
          <motion.div
            aria-hidden
            className="h-[3px] w-full origin-left bg-gradient-to-r from-indigo via-emerald to-canary"
            style={{ scaleX: lineScale }}
          />

          <Stagger className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5" stagger={0.07}>
            {process.map((step, i) => {
              const textCol = STEP_COLORS[i % STEP_COLORS.length];
              const barCol = BAR_COLORS[i % BAR_COLORS.length];
              const isActive = activeStep === i;
              return (
                <StaggerItem key={step.index} className="h-full">
                  <motion.div
                    onMouseEnter={() => setActiveStep(i)}
                    onClick={() => setActiveStep(i)}
                    whileHover={{ y: -2 }}
                    className={`group relative flex h-full cursor-pointer flex-col p-6 transition-colors duration-300 sm:p-7 ${
                      isActive ? "bg-paper-2/95" : "bg-white hover:bg-paper-2/60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider transition-colors"
                        style={{
                          color: isActive ? "#ffffff" : textCol,
                          backgroundColor: isActive ? textCol : "transparent",
                        }}
                      >
                        {step.index}
                      </span>
                      {i < process.length - 1 && (
                        <span className="hidden font-mono text-xs text-muted/45 lg:inline" aria-hidden>
                          →
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-ink">{step.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{step.description}</p>
                    <motion.span
                      aria-hidden
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay: 0.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      style={{ originX: 0, backgroundColor: barCol }}
                      className={`mt-6 block h-[3px] rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-8 group-hover:w-full"
                      }`}
                    />
                  </motion.div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
