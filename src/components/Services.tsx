"use client";

import SectionHeading from "./SectionHeading";
import TechIcon from "./TechIcon";
import { Stagger, StaggerItem } from "./SignatureLine";
import { useLanguage } from "@/context/LanguageContext";

const servicesData = {
  es: [
    {
      index: "01",
      title: "Ingeniería de Software",
      lead: "Diseño y desarrollo de aplicaciones web y móviles, arquitecturas escalables, APIs REST y sistemas centrados en datos.",
      tags: ["Python", "Django", "FastAPI", "React", "Next.js", "TypeScript", "PostgreSQL"],
      evidence: "Acuerdo Social · Agenda+ · DATASPILOT",
      accent: "#4f1bf7",
    },
    {
      index: "02",
      title: "Data Engineering & BI",
      lead: "Transformación ETL/ELT, modelado Lakehouse y analítica de negocio para convertir registros en decisiones claras.",
      tags: ["Microsoft Fabric", "SQL", "Python", "Power BI", "ETL / ELT", "Lakehouse Architecture"],
      evidence: "DATASPILOT · Fabric Associate",
      accent: "#00d67d",
    },
    {
      index: "03",
      title: "Inteligencia Artificial",
      lead: "Modelos predictivos, explicabilidad e integración práctica de agentes e IA generativa en flujos reales.",
      tags: ["Python", "XGBoost", "scikit-learn", "LangGraph", "IA Generativa"],
      evidence: "Routix · Fucho · CommunityLab · Mini ML",
      accent: "#ffe44d",
    },
    {
      index: "04",
      title: "Cloud & DevOps",
      lead: "Entornos reproducibles en nube, orquestación con contenedores, IaC y pipelines automatizados de despliegue.",
      tags: ["AWS", "AWS Lambda", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "CI/CD"],
      evidence: "IT Engine Lab · CommunityLab",
      accent: "#11131a",
    },
    {
      index: "05",
      title: "Desarrollo de Producto Digital",
      lead: "Construcción integral de productos orientados al usuario, apps móviles offline-first y automatización operativa.",
      tags: ["React", "Next.js", "React Native", "PWA", "Supabase", "n8n"],
      evidence: "Wattio · Acuerdo Social · Infocod",
      accent: "#4f1bf7",
    },
  ],
  en: [
    {
      index: "01",
      title: "Software Engineering",
      lead: "Web and mobile engineering, scalable architectures, REST APIs and data-backed transactional systems.",
      tags: ["Python", "Django", "FastAPI", "React", "Next.js", "TypeScript", "PostgreSQL"],
      evidence: "Acuerdo Social · Agenda+ · DATASPILOT",
      accent: "#4f1bf7",
    },
    {
      index: "02",
      title: "Data Engineering & BI",
      lead: "ETL/ELT transformations, Lakehouse modeling and business intelligence pipelines turned into actionable dashboards.",
      tags: ["Microsoft Fabric", "SQL", "Python", "Power BI", "ETL / ELT", "Lakehouse Architecture"],
      evidence: "DATASPILOT · Fabric Associate",
      accent: "#00d67d",
    },
    {
      index: "03",
      title: "Artificial Intelligence",
      lead: "Predictive modeling, explainability and production integration of AI agents and generative workflows.",
      tags: ["Python", "XGBoost", "scikit-learn", "LangGraph", "Generative AI"],
      evidence: "Routix · Fucho · CommunityLab · Mini ML",
      accent: "#ffe44d",
    },
    {
      index: "04",
      title: "Cloud & DevOps",
      lead: "Reproducible cloud environments, container orchestration, Infrastructure as Code and automated delivery pipelines.",
      tags: ["AWS", "AWS Lambda", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "CI/CD"],
      evidence: "IT Engine Lab · CommunityLab",
      accent: "#11131a",
    },
    {
      index: "05",
      title: "Digital Product Development",
      lead: "End-to-end human-centered products, offline-first mobile apps and streamlined workflow automation.",
      tags: ["React", "Next.js", "React Native", "PWA", "Supabase", "n8n"],
      evidence: "Wattio · Acuerdo Social · Infocod",
      accent: "#4f1bf7",
    },
  ],
};

export default function Services() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const services = servicesData[language];

  return (
    <section id="servicios" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            index="02"
            label={isEn ? "Focus areas" : "Especialidades"}
            title={isEn ? "What I build." : "Lo que construyo."}
          />
        </div>

        <Stagger className="border-t border-line" stagger={0.07}>
          {services.map((s) => (
            <StaggerItem key={s.index}>
              <article className="group grid gap-4 border-b border-line py-6 transition-colors sm:grid-cols-[0.95fr_1.25fr] sm:items-center sm:py-7">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: s.accent }}
                      aria-hidden
                    />
                    <span className="font-mono text-[11px] font-bold text-muted">{s.index}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-indigo sm:text-[27px]">
                    {s.title}
                  </h3>
                </div>

                <div>
                  <p className="text-sm leading-relaxed text-muted sm:text-[15px]">{s.lead}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span key={t} className="chip">
                        <TechIcon name={t} className="h-3.5 w-3.5 shrink-0" />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                  <a
                    href="#proyectos"
                    className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] font-medium text-muted transition-colors hover:text-indigo"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden />
                    <span>
                      {isEn ? "Proven in:" : "Demostrado en:"}{" "}
                      <strong className="font-semibold text-ink">{s.evidence}</strong>
                    </span>
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
