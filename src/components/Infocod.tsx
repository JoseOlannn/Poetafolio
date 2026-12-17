"use client";

import Image from "next/image";
import { Reveal } from "./SignatureLine";
import { useLanguage } from "@/context/LanguageContext";

const studioData = {
  es: [
    { title: "Sistemas empresariales", desc: "Operación, ventas, inventario y finanzas." },
    { title: "Business Intelligence", desc: "Datos orientados a decisiones claras." },
    { title: "Inteligencia Artificial", desc: "Automatización y modelos útiles." },
    { title: "Cloud & DevOps", desc: "Infraestructura y despliegues reproducibles." },
    { title: "Automatización", desc: "Optimización de procesos manuales." },
    { title: "Apps web y móviles", desc: "Producto completo, del API a la interfaz." },
  ],
  en: [
    { title: "Enterprise systems", desc: "Operations, sales, inventory and finance." },
    { title: "Business Intelligence", desc: "Data turned into clear decisions." },
    { title: "Artificial Intelligence", desc: "Practical automation and predictive models." },
    { title: "Cloud & DevOps", desc: "Reliable infrastructure and deployments." },
    { title: "Automation", desc: "Streamlining manual workflows." },
    { title: "Web & mobile apps", desc: "End-to-end delivery from API to UI." },
  ],
};

export default function Infocod() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const services = studioData[language];

  return (
    <section id="infocod" className="scroll-mt-24 bg-paper-2/60 px-5 pt-4 pb-16 sm:px-6 md:pb-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative grid gap-8 overflow-hidden rounded-3xl bg-ink p-6 text-white shadow-[0_28px_64px_-28px_rgba(17,19,26,0.55)] sm:gap-10 sm:p-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:p-12">
            {/* Ambient decorative rings */}
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-44 -right-28 h-[420px] w-[420px] rounded-full border border-indigo/25 shadow-[0_0_0_45px_rgba(79,27,247,0.06),0_0_0_90px_rgba(0,214,125,0.04)]"
            />

            {/* Left Column: Logo, Title & Bio */}
            <div className="relative z-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex h-16 w-40 items-center justify-center rounded-2xl bg-white p-2.5 shadow-sm">
                  <div className="relative h-full w-full">
                    <Image
                      src="/images/Infocod.png"
                      alt="Infocod"
                      fill
                      sizes="160px"
                      className="object-contain"
                    />
                  </div>
                </div>

                <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  {isEn ? "Building Infocod" : "Construyendo Infocod"}
                </h3>

                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
                  {isEn
                    ? "Technology studio where I design and build digital solutions for businesses. Integrating software, data, AI and automation to turn operational problems into maintainable products."
                    : "Estudio tecnológico donde diseño y construyo soluciones digitales para empresas. Integro software, datos, IA y automatización para transformar problemas operativos en productos mantenibles."}
                </p>
              </div>

              <p className="mt-6 font-mono text-xs font-semibold text-emerald">
                {isEn
                  ? "Founder / Developer · Tabasco, Mexico · Remote"
                  : "Founder / Developer · Tabasco, México · Servicios remotos"}
              </p>
            </div>

            {/* Right Column: Clean Divided Services List */}
            <div className="relative z-10 flex flex-col justify-center border-t border-white/15 pt-2 lg:border-t-0 lg:pt-0">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="flex flex-col items-start gap-1 border-b border-white/15 py-3.5 first:border-t-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:first:border-t"
                >
                  <strong className="font-display text-sm font-bold text-white sm:text-[15px]">
                    {s.title}
                  </strong>
                  <p className="text-left font-mono text-xs text-white/65 sm:max-w-[55%] sm:text-right">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
