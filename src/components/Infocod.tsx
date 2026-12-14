"use client";
import SectionHeading from "./SectionHeading";
import { Reveal, Stagger, StaggerItem } from "./SignatureLine";
import { SpotlightCard } from "./MotionPrimitives";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const capabilitiesData = {
  es: [
    { n: "01", title: "Sistemas empresariales", desc: "Operación, ventas, inventario y finanzas en un solo lugar." },
    { n: "02", title: "Business Intelligence", desc: "Datos transformados en decisiones claras." },
    { n: "03", title: "Inteligencia Artificial", desc: "Automatización y modelos útiles, no demos vacíos." },
    { n: "04", title: "Cloud & DevOps", desc: "Infraestructura que escala y se despliega sola." },
    { n: "05", title: "Automatización", desc: "Procesos manuales que se vuelven invisibles." },
    { n: "06", title: "Apps web y móviles", desc: "Producto completo, del API a la interfaz." },
  ],
  en: [
    { n: "01", title: "Enterprise systems", desc: "Operations, sales, inventory, and finance in one place." },
    { n: "02", title: "Business Intelligence", desc: "Data transformed into clear decisions." },
    { n: "03", title: "Artificial Intelligence", desc: "Automation and useful models, not empty demos." },
    { n: "04", title: "Cloud & DevOps", desc: "Infrastructure that scales and deploys itself." },
    { n: "05", title: "Automation", desc: "Manual processes that become invisible." },
    { n: "06", title: "Web and mobile apps", desc: "Complete product, from API to interface." },
  ],
};

export default function Infocod() {
  const { language } = useLanguage();
  const capabilities = capabilitiesData[language];

  return (
    <section id="infocod" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="08"
          label="Infocod"
          title={language === "en" ? "Building Infocod" : "Construyendo Infocod"}
          intro={
            language === "en"
              ? "I don't just build products. I'm also building the company behind them."
              : "No solo desarrollo productos. También estoy construyendo la empresa detrás de ellos."
          }
        />

        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-[1.05fr_1.15fr] lg:items-stretch lg:gap-10">
          <Reveal delay={0.05} className="flex">
            <SpotlightCard className="flex h-full w-full flex-col rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8 lg:p-9">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-center"
              >
                <div className="relative h-24 w-full max-w-[240px] sm:h-32 sm:max-w-[300px]">
                  <Image
                    src="/images/Infocod.png"
                    alt="Infocod"
                    fill
                    sizes="(max-width: 640px) 240px, 300px"
                    className="object-contain object-center"
                  />
                </div>
              </motion.div>

              <div className="mt-6 space-y-4 text-center">
                <p className="text-base leading-relaxed text-muted sm:text-[17px]">
                  <span className="font-semibold text-ink">Infocod</span>{" "}
                  {language === "en"
                    ? "is the studio where I design and build digital solutions for real companies. Software, data, artificial intelligence, and automation, no fluff."
                    : "es el estudio donde diseño y construyo soluciones digitales para empresas reales. Software, datos, inteligencia artificial y automatización, sin humo."}
                </p>
                <p className="text-[15px] leading-relaxed text-muted">
                  {language === "en"
                    ? "Started as an engineering practice. Today it's the way to turn operational problems into maintainable products."
                    : "Empezó como práctica de ingeniería. Hoy es la forma de convertir problemas operativos en productos mantenibles."}
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="mt-8 flex items-center justify-center gap-4 border-t border-line pt-6 lg:mt-auto"
              >
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-line bg-paper-2" aria-hidden>
                  <Image src="/images/Jose_Olan.jpeg" alt="" width={40} height={40} className="h-full w-full object-cover" />
                </div>
                <div className="text-left">
                  <p className="font-display text-sm font-bold text-ink">
                    Founder / Developer <span className="font-semibold text-indigo">· Infocod</span>
                  </p>
                  <p className="font-mono text-xs text-muted">
                    Tabasco, {language === "en" ? "Mexico - operating remotely" : "México - operando remoto"}
                  </p>
                </div>
              </motion.div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.12}>
            <Stagger className="overflow-hidden rounded-2xl border border-line bg-line shadow-xs" stagger={0.05}>
              <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
                {capabilities.map((c) => (
                  <StaggerItem key={c.n}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="group flex min-h-[144px] flex-col justify-between bg-white p-6 transition-colors hover:bg-paper-2 sm:min-h-[152px] sm:p-8"
                    >
                      <div>
                        <span className="font-mono text-xs font-bold tracking-wider text-indigo">{c.n}</span>
                        <h4 className="font-display mt-2.5 text-[16px] font-bold leading-snug text-ink">{c.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{c.desc}</p>
                      </div>
                      <motion.span
                        aria-hidden
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        style={{ originX: 0 }}
                        className="mt-6 block h-[2px] w-8 rounded-full bg-ink/15 transition-all duration-300 group-hover:w-full group-hover:bg-emerald"
                      />
                    </motion.div>
                  </StaggerItem>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-line bg-white px-6 py-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <span className="h-2 w-2 rounded-full bg-emerald" />
                  6 {language === "en" ? "work streams" : "líneas de trabajo"}
                </span>
                <span className="font-mono text-xs font-medium text-ink">
                  2024 - {language === "en" ? "present" : "hoy"}
                </span>
              </div>
            </Stagger>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
