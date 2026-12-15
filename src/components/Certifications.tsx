"use client";

import { useState, useEffect, useCallback } from "react";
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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [pdfLoaded, setPdfLoaded] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const openCert = useCallback((idx: number) => {
    setPdfLoaded(false);
    setSelectedIndex(idx);
  }, []);

  const closeCert = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const navigateCert = useCallback((delta: number) => {
    setPdfLoaded(false);
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + certifications.length) % certifications.length;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCert();
      if (e.key === "ArrowLeft") navigateCert(-1);
      if (e.key === "ArrowRight") navigateCert(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeCert, navigateCert]);

  const activeCert = selectedIndex !== null ? certifications[selectedIndex] : null;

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
            {certifications.map((cert, idx) => (
              <StaggerItem key={cert.title} className="h-full">
                <motion.button
                  type="button"
                  onClick={() => openCert(idx)}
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

      {/* Lightbox limpio estilo galería para visualizar PDFs */}
      <AnimatePresence>
        {activeCert && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-2 backdrop-blur-md sm:p-6"
            onClick={closeCert}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.97, opacity: 0, y: 14 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161d] text-white shadow-[0_32px_90px_-20px_rgba(0,0,0,0.75)]"
            >
              {/* Header minimalista de 1 fila */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div
                    className={`relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-white/15 ${
                      activeCert.vendor === "Oracle" ? "bg-black" : "bg-white"
                    }`}
                  >
                    <Image
                      src={activeCert.image}
                      alt={activeCert.title}
                      fill
                      className={activeCert.vendor === "Oracle" ? "object-cover scale-[1.15]" : "object-contain p-1"}
                      sizes="32px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 id="cert-modal-title" className="truncate font-display text-sm font-semibold text-white sm:text-base">
                      {activeCert.title}
                    </h3>
                    <p className="font-mono text-[11px] text-white/55">
                      {activeCert.vendor} · 0{selectedIndex + 1} / 0{certifications.length}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeCert.link}
                    download
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-medium text-white/90 transition-colors hover:bg-white/15"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span className="hidden sm:inline">
                      {language === "en" ? "Download" : "Descargar"}
                    </span>
                  </a>

                  <a
                    href={activeCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-white px-3.5 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:bg-emerald"
                  >
                    {language === "en" ? "Open" : "Abrir"} ↗
                  </a>

                  <button
                    type="button"
                    onClick={closeCert}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
                    aria-label={language === "en" ? "Close modal" : "Cerrar modal"}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Escenario limpio del documento PDF */}
              <div className="relative flex-1 min-h-0 bg-[#1e2028]">
                {!pdfLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#1e2028]">
                    <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/15 border-t-emerald" />
                    <span className="font-mono text-xs text-white/60">
                      {language === "en" ? "Loading document..." : "Cargando documento..."}
                    </span>
                  </div>
                )}

                <iframe
                  key={activeCert.link}
                  src={`${activeCert.link}#view=FitH&toolbar=0&navpanes=0`}
                  onLoad={() => setPdfLoaded(true)}
                  className="h-full w-full border-none"
                  title={activeCert.title}
                />

                {/* Flechas laterales discretas en desktop */}
                <button
                  type="button"
                  onClick={() => navigateCert(-1)}
                  aria-label={language === "en" ? "Previous certificate" : "Certificado anterior"}
                  className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#14161d]/80 text-white/80 backdrop-blur-sm transition-all hover:bg-white hover:text-ink"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => navigateCert(1)}
                  aria-label={language === "en" ? "Next certificate" : "Siguiente certificado"}
                  className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#14161d]/80 text-white/80 backdrop-blur-sm transition-all hover:bg-white hover:text-ink"
                >
                  ›
                </button>
              </div>

              {/* Barra inferior compacta para cambiar entre los 5 PDFs */}
              <div className="flex items-center gap-2 border-t border-white/10 bg-[#14161d] px-4 py-2.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => navigateCert(-1)}
                  aria-label={language === "en" ? "Previous" : "Anterior"}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs text-white/75 hover:bg-white/10 sm:hidden"
                >
                  ←
                </button>

                <div className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto sm:justify-center">
                  {certifications.map((c, idx) => {
                    const isCurrent = idx === selectedIndex;
                    return (
                      <button
                        key={c.title}
                        type="button"
                        onClick={() => openCert(idx)}
                        className={`shrink-0 rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                          isCurrent
                            ? "bg-white font-semibold text-ink"
                            : "text-white/60 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {c.title}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => navigateCert(1)}
                  aria-label={language === "en" ? "Next" : "Siguiente"}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs text-white/75 hover:bg-white/10 sm:hidden"
                >
                  →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
