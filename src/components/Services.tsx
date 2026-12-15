"use client";

import SectionHeading from "./SectionHeading";
import TechIcon from "./TechIcon";
import { Stagger, StaggerItem } from "./SignatureLine";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const servicesData = {
  es: [
    {
      index: "01",
      title: "Ingeniería",
      lead: "Sistemas robustos pensados para escalar y mantenerse con claridad.",
      tags: ["Arquitectura", "Backend", "APIs", "PostgreSQL"],
      accent: "#4f1bf7",
    },
    {
      index: "02",
      title: "Datos & IA",
      lead: "Modelos y tableros que convierten registros en decisiones medibles.",
      tags: ["Business Intelligence", "Data Analysis", "Machine Learning", "Python"],
      accent: "#00d67d",
    },
    {
      index: "03",
      title: "Infraestructura",
      lead: "Entornos reproducibles, despliegues automatizados y operación confiable.",
      tags: ["AWS", "Docker", "Linux", "CI/CD"],
      accent: "#ffe44d",
    },
    {
      index: "04",
      title: "Producto",
      lead: "Interfaces limpias, flujos intuitivos y automatización orientada a personas.",
      tags: ["React", "Next.js", "TypeScript", "Automatización"],
      accent: "#11131a",
    },
  ],
  en: [
    {
      index: "01",
      title: "Engineering",
      lead: "Robust systems designed to scale and remain maintainable over time.",
      tags: ["Architecture", "Backend", "APIs", "PostgreSQL"],
      accent: "#4f1bf7",
    },
    {
      index: "02",
      title: "Data & AI",
      lead: "Models and dashboards that turn raw records into measurable decisions.",
      tags: ["Business Intelligence", "Data Analysis", "Machine Learning", "Python"],
      accent: "#00d67d",
    },
    {
      index: "03",
      title: "Infrastructure",
      lead: "Reproducible environments, automated deployments and reliable operations.",
      tags: ["AWS", "Docker", "Linux", "CI/CD"],
      accent: "#ffe44d",
    },
    {
      index: "04",
      title: "Product",
      lead: "Clean interfaces, intuitive flows and human-centered automation.",
      tags: ["React", "Next.js", "TypeScript", "Automation"],
      accent: "#11131a",
    },
  ],
};

function ServiceIcon({ index }: { index: string }) {
  if (index === "01") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (index === "02") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    );
  }
  if (index === "03") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="2" y="3" width="20" height="7" rx="2" />
        <rect x="2" y="14" width="20" height="7" rx="2" />
        <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
        <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}

export default function Services() {
  const { language } = useLanguage();
  const services = servicesData[language];

  return (
    <section id="servicios" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label={language === "en" ? "What I build" : "Lo que construyo"}
          title={language === "en" ? "Beyond code" : "Más allá del código"}
          intro={
            language === "en"
              ? "Technical solutions adapted to your business or product problems."
              : "Soluciones técnicas adaptadas a los problemas de tu negocio o producto."
          }
        />

        {/* Filas abiertas con iconos vibrantes y divisores 1px (sin 4 cajas pesadas) */}
        <Stagger className="mt-12 divide-y divide-line border-y border-line md:mt-14" stagger={0.07}>
          {services.map((s) => {
            const isLightAccent = s.accent === "#ffe44d" || s.accent === "#00d67d";
            return (
              <StaggerItem key={s.title}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="group grid gap-5 py-8 transition-colors duration-300 hover:bg-paper-2/60 md:grid-cols-[72px_250px_1fr_auto] md:items-center md:px-4"
                >
                  <span className="font-mono text-xs font-bold tracking-widest text-indigo">
                    {s.index}
                  </span>

                  <div className="flex items-center gap-3.5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: s.accent,
                        color: isLightAccent ? "#11131a" : "#ffffff",
                      }}
                    >
                      <ServiceIcon index={s.index} />
                    </span>
                    <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                  </div>

                  <div>
                    <p className="text-[15px] leading-relaxed text-muted">{s.lead}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {s.tags.map((tag) => (
                        <span key={tag} className="chip">
                          <TechIcon name={tag} className="h-3.5 w-3.5 shrink-0" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <span
                    aria-hidden
                    className="hidden font-mono text-lg text-muted/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-indigo md:inline-block"
                  >
                    →
                  </span>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
