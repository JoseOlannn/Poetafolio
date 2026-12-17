"use client";

import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { useLanguage } from "@/context/LanguageContext";

const EXPERIENCES = {
  es: [
    {
      period: "2026 — Actualidad",
      role: "Software / Web Developer",
      org: "Cluster ITMX",
      desc: "Desarrollo de soluciones web y software, colaborando en el diseño e implementación de productos tecnológicos.",
      dot: "#00d67d",
    },
    {
      period: "2024 — Actualidad",
      role: "Founder & Lead Dev",
      org: "Infocod",
      desc: "Construcción de software a la medida, soluciones BI, automatización de procesos y sistemas cloud para empresas.",
      dot: "#4f1bf7",
    },
  ],
  en: [
    {
      period: "2026 — Present",
      role: "Software / Web Developer",
      org: "Cluster ITMX",
      desc: "Developing web and software solutions, collaborating on the design and implementation of technology products.",
      dot: "#00d67d",
    },
    {
      period: "2024 — Present",
      role: "Founder & Lead Dev",
      org: "Infocod",
      desc: "Building tailored software, BI solutions, workflow automation and cloud systems for businesses.",
      dot: "#4f1bf7",
    },
  ],
};

export default function Experience() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const entries = EXPERIENCES[language];

  return (
    <section
      id="trayectoria"
      className="scroll-mt-24 border-t border-line bg-paper-2/60 px-5 pt-16 pb-10 sm:px-6 md:pt-24 md:pb-12 md:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          label={isEn ? "Experience" : "Experiencia"}
          title={isEn ? "Professional Experience" : "Experiencia profesional"}
        />

        <div className="relative mt-10 border-l border-line pl-6 sm:pl-8 md:mt-12 md:border-l-0 md:pl-0">
          {/* Desktop timeline line at 24% */}
          <div aria-hidden className="absolute bottom-2 left-[24%] top-2 hidden w-px bg-line md:block" />

          {entries.map((entry, idx) => (
            <Reveal key={entry.org} delay={idx * 0.06}>
              <article className="relative grid gap-2 py-6 md:grid-cols-[24%_76%] md:gap-0 md:py-8">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-muted md:pr-6 md:pt-2">
                  {entry.period}
                </div>

                <div className="relative md:pl-9">
                  {/* Timeline marker */}
                  <span
                    aria-hidden
                    className="absolute -left-[30px] top-1.5 h-3 w-3 rounded-full ring-4 ring-paper-2 md:-left-[6px] md:top-3"
                    style={{ backgroundColor: entry.dot }}
                  />

                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1.5 font-mono text-sm font-bold text-indigo">{entry.org}</p>
                  <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-muted">{entry.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
