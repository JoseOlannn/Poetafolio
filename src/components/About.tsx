"use client";

import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { TeamPicnicScene } from "./EditorialMascots";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const METRICS = {
  es: [
    { value: "9", label: "Proyectos del portafolio", detail: "Full Stack · IA · DevTools", accent: "#4f1bf7" },
    { value: "15", label: "Certificados oficiales", detail: "Microsoft · Oracle · Google", accent: "#00d67d" },
    { value: "49+", label: "Insignias técnicas", detail: "Cloud, Data & DevOps", accent: "#ffe44d" },
    { value: "4", label: "Plataformas Cloud", detail: "AWS · Azure · GCP · OCI", accent: "#11131a" },
  ],
  en: [
    { value: "9", label: "Portfolio projects", detail: "Full Stack · AI · DevTools", accent: "#4f1bf7" },
    { value: "15", label: "Official certificates", detail: "Microsoft · Oracle · Google", accent: "#00d67d" },
    { value: "49+", label: "Technical badges", detail: "Cloud, Data & DevOps", accent: "#ffe44d" },
    { value: "4", label: "Cloud Platforms", detail: "AWS · Azure · GCP · OCI", accent: "#11131a" },
  ],
};

export default function About() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const metrics = METRICS[language];

  return (
    <section
      id="sobre-mi"
      className="scroll-mt-24 relative overflow-hidden border-b border-line/70 bg-paper-2/75 px-5 py-16 sm:px-6 md:py-28 md:px-10"
    >
      {/* Subtle geometric studio ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-52 -top-48 h-[540px] w-[540px] rounded-full border border-indigo/10 shadow-[0_0_0_60px_rgba(79,27,247,0.03),0_0_0_120px_rgba(0,214,125,0.03)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left: Story & Quote */}
          <div>
            <SectionHeading
              index="02"
              label={isEn ? "About me" : "Sobre mí"}
              title={isEn ? "Engineering with purpose." : "Ingeniería con propósito."}
            />

            <Reveal delay={0.06}>
              <div className="mt-8 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                {isEn ? (
                  <>
                    <p>
                      I am a <span className="font-semibold text-ink">software engineer</span> focused on building complete digital products, with a special interest in{" "}
                      <span className="font-semibold text-indigo">architecture, backend, data, artificial intelligence and cloud</span>.
                    </p>
                    <p>
                      I combine <span className="font-medium text-ink">software engineering, data analysis and user experience</span> to turn real-world problems into{" "}
                      <span className="rounded bg-canary/70 px-1.5 py-0.5 font-medium text-ink">maintainable, scalable and results-oriented</span> systems.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Soy <span className="font-semibold text-ink">ingeniero de software</span> enfocado en construir productos digitales completos, con especial interés en{" "}
                      <span className="font-semibold text-indigo">arquitectura, backend, datos, inteligencia artificial y cloud</span>.
                    </p>
                    <p>
                      Combino <span className="font-medium text-ink">ingeniería, análisis de datos y experiencia de usuario</span> para transformar problemas reales en aplicaciones y sistemas{" "}
                      <span className="rounded bg-canary/70 px-1.5 py-0.5 font-medium text-ink">mantenibles, escalables y orientados a resultados</span>.
                    </p>
                  </>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <blockquote className="mt-8 border-l-2 border-indigo py-1 pl-5">
                <p className="font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
                  {isEn ? (
                    <>
                      It is not just about creating applications, but building tools that{" "}
                      <span className="text-indigo">turn ideas into solutions</span>.
                    </>
                  ) : (
                    <>
                      No se trata solo de crear aplicaciones, sino de construir herramientas que{" "}
                      <span className="text-indigo">conviertan ideas en soluciones</span>.
                    </>
                  )}
                </p>
              </blockquote>
            </Reveal>
          </div>

          {/* Right: Editorial Illustrated Team Scene Card */}
          <Reveal delay={0.1}>
            <div className="mx-auto flex max-w-[430px] items-center justify-center rounded-3xl border border-line bg-white p-4 shadow-[10px_12px_0_rgba(79,27,247,0.12)] sm:p-8 lg:ml-auto lg:mr-0">
              <TeamPicnicScene />
            </div>
          </Reveal>
        </div>

        {/* 4-Stat Editorial Strip */}
        <Reveal delay={0.16}>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line lg:border-t lg:border-line">
            {metrics.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.06 * idx, duration: 0.4 }}
                className="rounded-2xl border border-line bg-white p-4 shadow-2xs lg:rounded-none lg:border-0 lg:bg-transparent lg:px-6 lg:py-6 lg:shadow-none lg:first:pl-0"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                    {m.value}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.accent }} aria-hidden />
                </div>
                <p className="mt-2 font-mono text-xs font-bold text-ink">{m.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
