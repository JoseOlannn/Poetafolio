"use client";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { SpotlightCard } from "./MotionPrimitives";
import { useLanguage } from "@/context/LanguageContext";

export default function Experience() {
  const { language } = useLanguage();

  const tags =
    language === "en"
      ? ["Web & Software", "Product Design", "Full Stack"]
      : ["Web & Software", "Diseño de Producto", "Full Stack"];

  return (
    <section id="trayectoria" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="07"
          label={language === "en" ? "Path" : "Trayectoria"}
          title={language === "en" ? "Professional Experience" : "Experiencia profesional"}
        />

        <div className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-[1.35fr_0.65fr] lg:items-stretch">
          <Reveal delay={0.05} className="flex">
            <div className="relative flex-1 border-l-2 border-line pl-6 pb-2 sm:pl-8">
              <span className="absolute -left-[7px] top-6 flex h-3 w-3 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald ring-4 ring-white" />
              </span>

              <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-xs transition-colors hover:border-indigo/30 sm:p-8">
                <div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">
                        Software / Web Developer
                      </h3>
                      <p className="mt-1 font-display text-base font-semibold text-indigo">
                        Cluster ITMX
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald/40 bg-emerald/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-deep">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-deep" />
                      2026 - {language === "en" ? "Present" : "Actualidad"}
                    </span>
                  </div>

                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                    {language === "en"
                      ? "Development of web and software solutions, collaborating on the design and implementation of technological products."
                      : "Desarrollo de soluciones web y de software, colaborando en el diseño e implementación de productos tecnológicos."}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </Reveal>

          {/* Tarjeta complementaria para balancear la grilla */}
          <Reveal delay={0.12} className="flex">
            <SpotlightCard className="flex w-full flex-col justify-between rounded-2xl border border-line bg-paper-2/90 p-6 sm:p-7">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo">
                  {language === "en" ? "In parallel" : "En paralelo"}
                </p>
                <h4 className="font-display mt-2 text-lg font-bold text-ink">
                  Founder &amp; Lead Dev · Infocod
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {language === "en"
                    ? "Building software, BI, automation and cloud systems for real companies since 2024."
                    : "Construyendo software, BI, automatización y sistemas cloud para empresas reales desde 2024."}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                <a
                  href="#infocod"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-indigo"
                >
                  Infocod ↗
                </a>
                <a
                  href="#certificaciones"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-indigo hover:text-indigo"
                >
                  49+ Badges
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
