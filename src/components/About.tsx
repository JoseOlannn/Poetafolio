"use client";

import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { TeamPicnicScene } from "./EditorialMascots";

const METRICS = {
  es: [
    { value: "9+", label: "Productos reales", detail: "ERP, Civic, ML, DevTools & Mobile", accent: "#4f1bf7" },
    { value: "49+", label: "Insignias técnicas", detail: "Certificaciones & Credly", accent: "#00d67d" },
    { value: "4", label: "Nubes principales", detail: "AWS · Azure · GCP · OCI", accent: "#ffe44d" },
  ],
  en: [
    { value: "9+", label: "Real products", detail: "ERP, Civic, ML, DevTools & Mobile", accent: "#4f1bf7" },
    { value: "49+", label: "Technical badges", detail: "Certifications & Credly", accent: "#00d67d" },
    { value: "4", label: "Major clouds", detail: "AWS · Azure · GCP · OCI", accent: "#ffe44d" },
  ],
};

export default function About() {
  const { language } = useLanguage();
  const metrics = METRICS[language];

  return (
    <section id="sobre-mi" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          label={language === "en" ? "About me" : "Sobre mí"}
          title={language === "en" ? "Code as a living space" : "Código como un espacio habitable"}
        />

        <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-14">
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
                    <span className="rounded bg-canary/70 px-1.5 py-0.5 font-medium text-ink">maintainable, scalable and results-oriented</span> technological solutions.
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
                    <span className="rounded bg-canary/70 px-1.5 py-0.5 font-medium text-ink">mantenibles, escalables y orientadas a resultados</span>.
                  </p>
                </>
              )}
            </div>
          </Reveal>

          {/* Cita abierta con barra vertical e insignia esmeralda (sin caja cerrada) */}
          <Reveal delay={0.14}>
            <blockquote className="border-l-2 border-indigo pl-6 py-2">
              <span
                aria-hidden
                className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald font-display text-lg font-bold text-ink"
              >
                “
              </span>
              <p className="font-display text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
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
                  transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: 0 }}
                  className="h-0.5 w-8 rounded-full bg-indigo"
                />
                <span className="font-mono text-xs uppercase tracking-wider text-muted">jose_olan</span>
              </footer>
            </blockquote>

            <div className="mt-7 flex justify-center lg:justify-start">
              <TeamPicnicScene />
            </div>
          </Reveal>
        </div>

        {/* Tira abierta de métricas con insignias vibrantes y divisores 1px */}
        <Reveal delay={0.18}>
          <div className="mt-14 grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:mt-16">
            {metrics.map((m) => (
              <div key={m.label} className="flex items-center gap-4 py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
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
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
