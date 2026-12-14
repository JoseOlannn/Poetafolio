"use client";

import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { SpotlightCard } from "./MotionPrimitives";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const HIGHLIGHTS = {
  es: ["Full Stack & APIs", "Data / ML / AI", "Cloud & DevOps"],
  en: ["Full Stack & APIs", "Data / ML / AI", "Cloud & DevOps"],
};

const METRICS = {
  es: [
    { value: "6+", label: "Productos reales", detail: "ERP, ML, SaaS & Mobile", accent: "#4f1bf7" },
    { value: "49+", label: "Insignias técnicas", detail: "Certificaciones & Credly", accent: "#00d67d" },
    { value: "4", label: "Nubes principales", detail: "AWS · Azure · GCP · OCI", accent: "#ffe44d" },
  ],
  en: [
    { value: "6+", label: "Real products", detail: "ERP, ML, SaaS & Mobile", accent: "#4f1bf7" },
    { value: "49+", label: "Technical badges", detail: "Certifications & Credly", accent: "#00d67d" },
    { value: "4", label: "Major clouds", detail: "AWS · Azure · GCP · OCI", accent: "#ffe44d" },
  ],
};

export default function About() {
  const { language } = useLanguage();
  const highlights = HIGHLIGHTS[language];
  const metrics = METRICS[language];

  return (
    <section id="sobre-mi" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          label={language === "en" ? "About me" : "Sobre mí"}
          title={language === "en" ? "Code as a living space" : "Código como un espacio habitable"}
        />

        <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-12">
          <Reveal delay={0.05}>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {language === "en" ? (
                <>
                  <p>
                    I am a <span className="font-semibold text-ink">software engineer</span> focused on building complete digital products, with a special interest in{" "}
                    <span className="font-semibold text-indigo">software architecture, backend, data, AI and cloud</span>.
                  </p>
                  <p>
                    I design and develop applications, APIs and enterprise systems, working with{" "}
                    <span className="font-medium text-ink">backend architectures, databases, Business Intelligence, Machine Learning, Generative AI, Docker, Cloud and CI/CD</span>.
                  </p>
                  <p>
                    I combine <span className="font-medium text-ink">software engineering, data and user experience</span> to transform real problems and ideas into{" "}
                    <span className="rounded bg-canary/65 px-1.5 py-0.5 font-medium text-ink">maintainable, scalable and results-oriented</span> technological solutions.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Soy un <span className="font-semibold text-ink">ingeniero de software</span> enfocado en construir productos digitales completos, con especial interés en{" "}
                    <span className="font-semibold text-indigo">arquitectura de software, backend, datos, inteligencia artificial y cloud</span>.
                  </p>
                  <p>
                    Diseño y desarrollo aplicaciones, APIs y sistemas empresariales, trabajando con{" "}
                    <span className="font-medium text-ink">arquitecturas backend, bases de datos, Business Intelligence, Machine Learning, IA generativa, Docker, Cloud y CI/CD</span>.
                  </p>
                  <p>
                    Combino <span className="font-medium text-ink">ingeniería de software, datos y experiencia de usuario</span> para transformar ideas y problemas reales en soluciones tecnológicas{" "}
                    <span className="rounded bg-canary/65 px-1.5 py-0.5 font-medium text-ink">mantenibles, escalables y orientadas a resultados</span>.
                  </p>
                </>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.14} className="space-y-4">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="relative"
            >
              <SpotlightCard className="rounded-2xl border border-line bg-white p-6 shadow-[0_16px_40px_-20px_rgba(17,19,26,0.12)] sm:p-8">
                <motion.span
                  aria-hidden
                  initial={{ scale: 0, rotate: -12 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 }}
                  className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald font-display text-xl font-bold text-ink"
                >
                  “
                </motion.span>
                <p className="font-display text-xl font-semibold leading-relaxed text-ink">
                  {language === "en" ? (
                    <>
                      I don&apos;t just develop applications; I build tools that{" "}
                      <span className="text-indigo">turn ideas into solutions</span>.
                    </>
                  ) : (
                    <>
                      No desarrollo únicamente aplicaciones; construyo herramientas que{" "}
                      <span className="text-indigo">convierten ideas en soluciones</span>.
                    </>
                  )}
                </p>
                <footer className="mt-6 flex items-center gap-3">
                  <motion.span
                    aria-hidden
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originX: 0 }}
                    className="h-0.5 w-8 rounded-full bg-indigo"
                  />
                  <span className="font-mono text-xs uppercase tracking-wider text-muted">jose_olan</span>
                </footer>
              </SpotlightCard>
            </motion.div>

            <div className="flex flex-wrap gap-2">
              {highlights.map((item, idx) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 font-mono text-xs text-ink"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: idx === 0 ? "#4f1bf7" : idx === 1 ? "#00d67d" : "#ffe44d" }}
                  />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Tira Bento de métricas rápidas */}
        <Reveal delay={0.18}>
          <div className="mt-10 grid gap-4 sm:grid-cols-3 md:mt-12">
            {metrics.map((m) => (
              <SpotlightCard
                key={m.label}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo/30"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold"
                  style={{
                    backgroundColor: m.accent,
                    color: m.accent === "#4f1bf7" ? "#ffffff" : "#11131a",
                  }}
                >
                  {m.value}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-ink">{m.label}</p>
                  <p className="truncate font-mono text-xs text-muted">{m.detail}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
