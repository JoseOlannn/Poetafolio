"use client";

import { useState, useEffect } from "react";
import SectionHeading from "./SectionHeading";
import { Reveal, Stagger, StaggerItem } from "./SignatureLine";
import { Magnetic, SpotlightCard } from "./MotionPrimitives";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const certifications = [
  { vendor: "Oracle", title: "OCI Data Science Professional", accent: "#4f1bf7", image: "/certs/oci-data-science.jpg", link: "/pdfs/DataScienteOracle.pdf" },
  { vendor: "Oracle", title: "OCI AI Foundations", accent: "#4f1bf7", image: "/certs/oci-ai.jpg", link: "/pdfs/IAOracle.pdf" },
  { vendor: "Oracle", title: "OCI Foundations", accent: "#00d67d", image: "/certs/oci-foundations.jpg", link: "/pdfs/AssociateOracle.pdf" },
  { vendor: "Microsoft", title: "Azure Data Fundamentals", accent: "#4f1bf7", image: "/certs/microsoft-certified-fundamentals-badge.svg", link: "/pdfs/DataFudamento.pdf" },
  { vendor: "GitHub", title: "GitHub Foundations", accent: "#11131a", image: "/certs/github-foundations.svg", link: "/pdfs/Github_Fudamentos.pdf" },
];

const badges = [
  { title: "MongoDB Skill", image: "/badges/from-relational-model-sql-to-mongodbs-document-mode.1.png" },
  { title: "GCP Computing Foundations", image: "/badges/google-cloud-computing-foundations-certificate.png" },
  { title: "GCP Data Analytics", image: "/badges/google-cloud-data-analytics-certificate.png" },
  { title: "GCP Cloud Engineering", image: "/badges/google-cloud-engineering-certificate.png" },
  { title: "Google Data Analytics Pro", image: "/badges/google-data-analytics-professional-certificate-v-3-Photoroom.png" },
  { title: "Linux DevOps & SRE (LFS162)", image: "/badges/lfs162-introduction-to-devops-and-site-reliability-.png" },
  { title: "Red Hat AI Foundations", image: "/badges/red-hat-ai-foundations-executive-skills-badge.png" },
  { title: "Data Science Python", image: "/badges/data-science-essentials-with-python.png" },
  { title: "Cisco Data Science", image: "/badges/core-skills-learning-path.png" },
];

export default function Certifications() {
  const { language } = useLanguage();
  const [selectedCert, setSelectedCert] = useState<{ title: string; link: string } | null>(null);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (!selectedCert) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certificaciones" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          label={language === "en" ? "Certifications & Credentials" : "Certificaciones & Credenciales"}
          title={language === "en" ? "What I keep learning" : "Lo que sigo aprendiendo"}
          intro={
            language === "en"
              ? "A collection of certifications and badges that support my training in Software, Data, AI, Cloud and DevOps."
              : "Una colección de certificaciones e insignias que respaldan mi formación en Software, Data, AI, Cloud y DevOps."
          }
        />

        <div className="mt-14 md:mt-16">
          <Reveal>
            <h3 className="mb-6 font-display text-2xl font-bold text-ink">
              {language === "en" ? "Core Certifications" : "Certificaciones principales"}
            </h3>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5" stagger={0.07}>
            {certifications.map((cert) => (
              <StaggerItem key={cert.title} className="h-full">
                <motion.button
                  type="button"
                  onClick={() => setSelectedCert({ title: cert.title, link: cert.link })}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="group flex h-full w-full flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6 text-center transition-all duration-300 hover:border-indigo/40 hover:shadow-[0_18px_40px_-24px_rgba(79,27,247,0.28)] cursor-pointer"
                >
                  <div
                    className={`relative mb-1 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                      cert.vendor === "Oracle" ? "border-black/10 bg-black" : "border-line bg-white"
                    }`}
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className={cert.vendor === "Oracle" ? "object-cover scale-[1.15]" : "object-contain p-3"}
                      sizes="80px"
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                      {cert.vendor}
                    </p>
                    <h4 className="mt-1 font-display text-[15px] font-bold leading-tight text-ink">
                      {cert.title}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-paper-2 px-3 py-1 font-mono text-[11px] font-medium text-muted transition-colors group-hover:bg-indigo group-hover:text-white">
                    {language === "en" ? "View PDF" : "Ver PDF"} ↗
                  </span>
                </motion.button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Carrusel infinito de insignias dual-track */}
        <div className="mt-16 md:mt-20">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-2xl font-bold text-ink">
                {language === "en" ? "Technical Badges" : "Insignias técnicas"}
              </h3>

              <button
                type="button"
                onClick={() => setCarouselPaused((p) => !p)}
                className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-indigo hover:text-indigo"
              >
                <span
                  className={`h-2 w-2 rounded-full ${carouselPaused ? "bg-canary border border-ink/20" : "bg-emerald"}`}
                />
                {carouselPaused
                  ? language === "en"
                    ? "Resume carousel"
                    : "Reanudar carrusel"
                  : language === "en"
                    ? "Pause carousel"
                    : "Pausar carrusel"}
              </button>
            </div>
          </Reveal>

          <div
            className={`marquee-wrapper relative mt-6 flex w-full overflow-hidden rounded-2xl border border-line bg-white/80 py-3 [mask-image:linear-gradient(to_right,transparent_0,black_6%,black_94%,transparent_100%)] ${
              carouselPaused ? "marquee-paused" : ""
            }`}
          >
            {[0, 1].map((trackIdx) => (
              <div
                key={trackIdx}
                aria-hidden={trackIdx === 1}
                className="marquee-track flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
              >
                {badges.map((badge, i) => (
                  <div
                    key={`${trackIdx}-${badge.title}-${i}`}
                    className="group/badge flex w-28 shrink-0 flex-col items-center gap-2 rounded-xl border border-transparent p-2 transition-all duration-300 hover:border-line hover:bg-paper-2/70 sm:w-36"
                    title={badge.title}
                  >
                    <div className="relative h-20 w-20 transition-transform duration-300 group-hover/badge:scale-110 sm:h-28 sm:w-28">
                      <Image
                        src={badge.image}
                        alt={badge.title}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 80px, 112px"
                      />
                    </div>
                    <span className="line-clamp-1 text-center font-mono text-[10px] text-muted group-hover/badge:text-ink">
                      {badge.title}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={0.12}>
          <SpotlightCard className="mt-14 rounded-2xl border border-line bg-white p-6 shadow-xs md:mt-16 md:px-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald font-mono text-[17px] font-bold text-ink">
                  49+
                </span>
                <div>
                  <p className="font-display text-[17px] font-bold text-ink">
                    {language === "en" ? "Additional technical badges" : "Insignias técnicas adicionales"}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {language === "en" ? "Verified skills in Cloud, AI & Data" : "Habilidades verificadas en Cloud, AI y Datos"}
                  </p>
                </div>
              </div>
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="https://www.credly.com/users/jose-olannnn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-mono text-[13px] font-medium text-white transition-all duration-300 hover:bg-indigo hover:shadow-[0_12px_24px_-12px_rgba(79,27,247,0.45)] sm:w-auto"
                >
                  {language === "en" ? "View all on Credly" : "Ver todas en Credly"} ↗
                </a>
              </Magnetic>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
                <div className="min-w-0 flex-1">
                  <h3 id="cert-modal-title" className="truncate font-display text-sm font-bold text-ink sm:text-base">
                    {selectedCert.title}
                  </h3>
                  <p className="font-mono text-[11px] text-muted">
                    {language === "en" ? "Certificate Viewer" : "Visor de Certificado"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-indigo px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-ink"
                  >
                    {language === "en" ? "Open PDF" : "Abrir PDF"} ↗
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-paper-2 text-muted transition-colors hover:bg-ink hover:text-white"
                    aria-label={language === "en" ? "Close modal" : "Cerrar modal"}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-paper-2">
                <iframe
                  src={`${selectedCert.link}#toolbar=0&navpanes=0&scrollbar=0`}
                  className="h-full w-full border-none"
                  title={selectedCert.title}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
