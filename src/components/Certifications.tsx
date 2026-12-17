"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { Magnetic, SpotlightCard } from "./MotionPrimitives";
import { ScholarOwlBadge } from "./EditorialMascots";
import {
  certifications,
  technicalBadges,
  VENDORS,
  type VendorFilter,
  type CertItem,
} from "@/data/certifications";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

type FilteredEntry = {
  cert: CertItem;
  masterIndex: number;
};

function StagePreviewCard({
  entry,
  positionInList,
  totalInList,
  language,
  onOpenPdf,
  onStep,
}: {
  entry: FilteredEntry;
  positionInList: number;
  totalInList: number;
  language: "es" | "en";
  onOpenPdf: (idx: number) => void;
  onStep: (delta: number) => void;
}) {
  const { cert, masterIndex } = entry;
  const isEn = language === "en";
  const isDark = Boolean(cert.featured);
  const reduced = useSafeReducedMotion();

  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const rotateY = useTransform(smoothX, [0, 1], [-5.5, 5.5]);
  const rotateX = useTransform(smoothY, [0, 1], [5.5, -5.5]);
  const sheenX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const sheenBg = useTransform(
    [sheenX, sheenY],
    ([x, y]: string[]) =>
      `radial-gradient(360px circle at ${x} ${y}, ${
        isDark ? "rgba(0, 214, 125, 0.16)" : "rgba(79, 27, 247, 0.1)"
      }, transparent 65%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const counterLabel = `${String(positionInList + 1).padStart(2, "0")} / ${String(totalInList).padStart(2, "0")}`;
  const progressPct = totalInList > 0 ? ((positionInList + 1) / totalInList) * 100 : 100;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
      className={`relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-shadow duration-300 sm:p-7 ${
        isDark
          ? "border-ink bg-ink text-white shadow-[0_28px_60px_-26px_rgba(17,19,26,0.65)]"
          : "border-line bg-white text-ink shadow-[0_24px_50px_-28px_rgba(17,19,26,0.2)]"
      }`}
    >
      {/* Top brand accent ribbon */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-20 h-1.5"
        style={{ backgroundColor: cert.brandColor }}
      />

      {/* Interactive cursor sheen */}
      {!reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background: sheenBg }}
        />
      )}

      {/* Subtle corner halftone grid accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: cert.brandColor }}
      />

      {/* Animated certificate spotlight body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={cert.title}
          initial={reduced ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-1 flex-col justify-between"
        >
          {/* Metadata header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                  isDark ? "bg-white/10 text-emerald" : "bg-paper-2 text-ink"
                }`}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cert.brandColor }} />
                {cert.vendor}
              </span>

              <span
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                  isDark ? "bg-canary text-ink" : "bg-indigo/10 text-indigo"
                }`}
              >
                {cert.level}
              </span>

              {cert.featured && (
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                    isDark ? "bg-emerald text-ink" : "bg-emerald/20 text-emerald-deep"
                  }`}
                >
                  ★ {isEn ? "Key" : "Clave"}
                </span>
              )}
            </div>

            <span
              className={`font-mono text-xs font-bold tabular-nums ${
                isDark ? "text-white/60" : "text-muted"
              }`}
            >
              {counterLabel}
            </span>
          </div>

          {/* Center spotlight: badge + title + summary */}
          <div className="my-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div
              className={`relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-sm sm:h-28 sm:w-28 ${
                cert.vendor === "Oracle"
                  ? "border-white/15 bg-black"
                  : isDark
                    ? "border-white/15 bg-white"
                    : "border-line bg-paper-2/70"
              }`}
            >
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                quality={95}
                className={cert.vendor === "Oracle" ? "object-contain p-1" : "object-contain p-2.5"}
                sizes="160px"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p
                className={`font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
                  isDark ? "text-emerald" : "text-indigo"
                }`}
              >
                {cert.area[language]}
              </p>
              <h3
                className={`mt-1.5 font-display text-2xl font-bold leading-tight tracking-tight sm:text-[26px] ${
                  isDark ? "text-white" : "text-ink"
                }`}
              >
                {cert.title}
              </h3>
              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  isDark ? "text-white/75" : "text-muted"
                }`}
              >
                {cert.summary[language]}
              </p>
            </div>
          </div>

          {/* Skills tags */}
          <div className="flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                  isDark
                    ? "border-white/15 bg-white/8 text-white/90"
                    : "border-line bg-paper-2/80 text-ink"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Stage footer controls + progress bar */}
      <div className="relative z-10 mt-6 pt-4">
        <div
          className={`mb-4 h-1 w-full overflow-hidden rounded-full ${
            isDark ? "bg-white/10" : "bg-paper-2"
          }`}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: isDark ? "#00d67d" : cert.brandColor }}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onOpenPdf(masterIndex)}
            className={`group/open inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold transition-all duration-300 cursor-pointer ${
              isDark
                ? "bg-emerald text-ink hover:bg-canary"
                : "bg-ink text-white hover:bg-indigo"
            }`}
          >
            <span>{isEn ? "Open official PDF" : "Abrir PDF oficial"}</span>
            <span className="transition-transform duration-300 group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5">
              ↗
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label={isEn ? "Previous credential" : "Credencial anterior"}
              className={`flex h-10 w-10 items-center justify-center rounded-full border font-mono text-sm transition-colors cursor-pointer ${
                isDark
                  ? "border-white/15 bg-white/5 text-white hover:bg-white hover:text-ink"
                  : "border-line bg-paper-2 text-ink hover:border-indigo hover:text-indigo"
              }`}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label={isEn ? "Next credential" : "Siguiente credencial"}
              className={`flex h-10 w-10 items-center justify-center rounded-full border font-mono text-sm transition-colors cursor-pointer ${
                isDark
                  ? "border-white/15 bg-white/5 text-white hover:bg-white hover:text-ink"
                  : "border-line bg-paper-2 text-ink hover:border-indigo hover:text-indigo"
              }`}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [focusedMasterIndex, setFocusedMasterIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"showcase" | "grid">("showcase");
  const [pdfLoaded, setPdfLoaded] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [activeVendor, setActiveVendor] = useState<VendorFilter>("All");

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

  const filteredCerts: FilteredEntry[] = certifications
    .map((cert, masterIndex) => ({ cert, masterIndex }))
    .filter(({ cert }) => activeVendor === "All" || cert.vendor === activeVendor);

  const focusedPos = filteredCerts.findIndex((item) => item.masterIndex === focusedMasterIndex);
  const safePos = focusedPos >= 0 ? focusedPos : 0;
  const focusedEntry = filteredCerts[safePos] ?? { cert: certifications[0], masterIndex: 0 };

  const handleVendorChange = (vendor: VendorFilter) => {
    setActiveVendor(vendor);
    const nextList = certifications
      .map((cert, masterIndex) => ({ cert, masterIndex }))
      .filter(({ cert }) => vendor === "All" || cert.vendor === vendor);
    if (nextList.length > 0 && !nextList.some((item) => item.masterIndex === focusedMasterIndex)) {
      setFocusedMasterIndex(nextList[0].masterIndex);
    }
  };

  const handleStageStep = (delta: number) => {
    if (filteredCerts.length === 0) return;
    const nextPos = (safePos + delta + filteredCerts.length) % filteredCerts.length;
    setFocusedMasterIndex(filteredCerts[nextPos].masterIndex);
  };

  const activeCert = selectedIndex !== null ? certifications[selectedIndex] : null;
  const currentNum = selectedIndex !== null ? String(selectedIndex + 1).padStart(2, "0") : "00";
  const totalNum = String(certifications.length).padStart(2, "0");

  return (
    <section id="certificaciones" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header con mascota graduada + métricas */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05"
            label={isEn ? "Certifications & Credentials" : "Certificaciones & Credenciales"}
            title={isEn ? "Interactive Credential Vault" : "Bóveda de Certificaciones"}
            intro={
              isEn
                ? "Explore each official credential interactively or switch to grid view to inspect every certificate PDF."
                : "Explora cada credencial de forma interactiva o cambia a vista mosaico para revisar el PDF oficial de cada certificado."
            }
          />

          <Reveal delay={0.1}>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
              <ScholarOwlBadge />
              <div className="flex flex-col items-start gap-2 pb-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-bold tracking-tight text-indigo sm:text-5xl">
                    {certifications.length}
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                    {isEn ? "Verified PDFs" : "Certificados"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald/35 bg-emerald/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-deep">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-deep" />
                    5 {isEn ? "Issuers" : "Emisores"}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-line bg-white px-3 py-1 font-mono text-[11px] font-semibold text-ink">
                    49+ Badges
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Barra superior: Filtros por emisor + Selector de modo */}
        <div className="mt-10 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="no-scrollbar -mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            role="tablist"
            aria-label={isEn ? "Filter certifications by issuer" : "Filtrar certificaciones por emisor"}
          >
            {VENDORS.map((vendor) => {
              const isActive = activeVendor === vendor;
              const count =
                vendor === "All"
                  ? certifications.length
                  : certifications.filter((c) => c.vendor === vendor).length;
              const label = vendor === "All" ? (isEn ? "All" : "Todos") : vendor;

              return (
                <button
                  key={vendor}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleVendorChange(vendor)}
                  className={`relative min-h-[38px] shrink-0 rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    isActive ? "font-semibold text-white" : "border border-line bg-white text-muted hover:border-indigo/40 hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cert-vendor-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span className={`relative z-10 ml-1.5 text-[10px] ${isActive ? "text-emerald" : "opacity-60"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Segmented View Switch */}
          <div className="inline-flex shrink-0 self-start rounded-full border border-line bg-paper-2 p-1 sm:self-auto">
            <button
              type="button"
              aria-pressed={viewMode === "showcase"}
              onClick={() => setViewMode("showcase")}
              className={`min-h-[34px] rounded-full px-3.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                viewMode === "showcase" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink"
              }`}
            >
              {isEn ? "Interactive 3D" : "Escenario 3D"}
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className={`min-h-[34px] rounded-full px-3.5 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                viewMode === "grid" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink"
              }`}
            >
              {isEn ? "Grid View" : "Mosaico"}
            </button>
          </div>
        </div>

        {/* Vista principal: Escenario 3D interactivo + Expediente selector */}
        {viewMode === "showcase" ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
            <StagePreviewCard
              entry={focusedEntry}
              positionInList={safePos}
              totalInList={filteredCerts.length}
              language={language}
              onOpenPdf={openCert}
              onStep={handleStageStep}
            />

            {/* Columna derecha: Lista interactiva de credenciales */}
            <div className="flex flex-col rounded-2xl border border-line bg-white/95 p-3 shadow-xs sm:p-4">
              <div className="flex items-center justify-between border-b border-line px-2 pb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                  {filteredCerts.length} {isEn ? "Credentials" : "Credenciales"}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {isEn ? "Select to inspect" : "Selecciona para inspeccionar"}
                </span>
              </div>

              <div
                role="listbox"
                aria-label={isEn ? "Certification list" : "Lista de certificaciones"}
                className="mt-3 max-h-[372px] space-y-1.5 overflow-y-auto pr-1"
              >
                {filteredCerts.map(({ cert, masterIndex }) => {
                  const isFocused = masterIndex === focusedEntry.masterIndex;
                  return (
                    <div
                      key={cert.title}
                      className={`group relative flex items-center gap-2 rounded-xl border transition-all duration-200 ${
                        isFocused
                          ? "border-indigo/40 bg-indigo/[0.06] shadow-2xs"
                          : "border-transparent bg-paper-2/50 hover:border-line hover:bg-paper-2"
                      }`}
                    >
                      {isFocused && (
                        <motion.span
                          layoutId="active-cert-bar"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-indigo"
                        />
                      )}

                      <button
                        type="button"
                        role="option"
                        aria-selected={isFocused}
                        onClick={() => setFocusedMasterIndex(masterIndex)}
                        className="flex min-w-0 flex-1 items-center gap-3 p-2.5 pl-3 text-left cursor-pointer"
                      >
                        <div
                          className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border ${
                            cert.vendor === "Oracle" ? "border-black/15 bg-black" : "border-line bg-white"
                          }`}
                        >
                          <Image
                            src={cert.image}
                            alt=""
                            fill
                            quality={90}
                            className={cert.vendor === "Oracle" ? "object-contain p-0.5" : "object-contain p-1"}
                            sizes="80px"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: cert.brandColor }}
                            />
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                              {cert.vendor} · {cert.level}
                            </span>
                            {cert.featured && (
                              <span className="text-[10px] text-indigo" title={isEn ? "Featured" : "Destacado"}>
                                ★
                              </span>
                            )}
                          </div>
                          <p
                            className={`truncate font-display text-sm font-bold ${
                              isFocused ? "text-indigo" : "text-ink"
                            }`}
                          >
                            {cert.title}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => openCert(masterIndex)}
                        aria-label={isEn ? `Open ${cert.title} PDF` : `Abrir PDF de ${cert.title}`}
                        className={`mr-2 inline-flex h-8 shrink-0 items-center gap-1 rounded-full border px-2.5 font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                          isFocused
                            ? "border-indigo bg-indigo text-white hover:bg-ink"
                            : "border-line bg-white text-muted opacity-80 group-hover:opacity-100 hover:border-indigo hover:text-indigo"
                        }`}
                      >
                        PDF ↗
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Vista alternativa en Mosaico compacto */
          <motion.div layout className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCerts.map(({ cert, masterIndex }) => (
                <motion.button
                  key={cert.title}
                  layout
                  type="button"
                  onClick={() => openCert(masterIndex)}
                  initial={{ opacity: 0, scale: 0.97, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.985 }}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-line bg-white p-4 text-left transition-all duration-300 hover:border-indigo/35 hover:shadow-[0_16px_36px_-22px_rgba(79,27,247,0.28)] cursor-pointer"
                >
                  <span
                    aria-hidden
                    className="absolute inset-y-2 left-0 w-[3px] origin-center scale-y-0 rounded-r-full transition-transform duration-300 group-hover:scale-y-100"
                    style={{ backgroundColor: cert.brandColor }}
                  />

                  <div
                    className={`relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      cert.vendor === "Oracle" ? "border-black/10 bg-black" : "border-line bg-paper-2/50"
                    }`}
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      quality={95}
                      className={cert.vendor === "Oracle" ? "object-contain p-0.5" : "object-contain p-1.5"}
                      sizes="140px"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: cert.brandColor }}
                      />
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                        {cert.vendor} · {cert.level}
                      </span>
                    </div>
                    <h4 className="mt-1 line-clamp-2 font-display text-[14px] font-bold leading-snug text-ink transition-colors group-hover:text-indigo">
                      {cert.title}
                    </h4>
                  </div>

                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper-2/70 font-mono text-xs text-muted transition-all duration-300 group-hover:border-indigo group-hover:bg-indigo group-hover:text-white"
                  >
                    ↗
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Carrusel infinito de insignias adicionales dual-track */}
        <div className="mt-16 md:mt-20">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-2xl font-bold text-ink">
                {isEn ? "Technical Badges" : "Insignias técnicas"}
              </h3>

              <button
                type="button"
                onClick={() => setCarouselPaused((p) => !p)}
                className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1 font-mono text-[11px] font-medium text-ink transition-colors hover:border-indigo hover:text-indigo cursor-pointer"
              >
                <span
                  className={`h-2 w-2 rounded-full ${carouselPaused ? "border border-ink/20 bg-canary" : "bg-emerald"}`}
                />
                {carouselPaused
                  ? isEn
                    ? "Resume carousel"
                    : "Reanudar carrusel"
                  : isEn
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
                {technicalBadges.map((badge, i) => (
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
                    {isEn ? "Additional technical badges" : "Insignias técnicas adicionales"}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {isEn ? "Verified skills in Cloud, AI & Data" : "Habilidades verificadas en Cloud, AI y Datos"}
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
                  {isEn ? "View all on Credly" : "Ver todas en Credly"} ↗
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
                      quality={95}
                      className={activeCert.vendor === "Oracle" ? "object-contain p-0.5" : "object-contain p-1"}
                      sizes="96px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 id="cert-modal-title" className="truncate font-display text-sm font-semibold text-white sm:text-base">
                      {activeCert.title}
                    </h3>
                    <p className="font-mono text-[11px] text-white/55">
                      {activeCert.vendor} · {currentNum} / {totalNum}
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
                      {isEn ? "Download" : "Descargar"}
                    </span>
                  </a>

                  <a
                    href={activeCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-white px-3.5 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:bg-emerald"
                  >
                    {isEn ? "Open" : "Abrir"} ↗
                  </a>

                  <button
                    type="button"
                    onClick={closeCert}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
                    aria-label={isEn ? "Close modal" : "Cerrar modal"}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="relative min-h-0 flex-1 bg-[#1e2028]">
                {!pdfLoaded && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#1e2028]">
                    <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/15 border-t-emerald" />
                    <span className="font-mono text-xs text-white/60">
                      {isEn ? "Loading document..." : "Cargando documento..."}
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

                <button
                  type="button"
                  onClick={() => navigateCert(-1)}
                  aria-label={isEn ? "Previous certificate" : "Certificado anterior"}
                  className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#14161d]/80 text-white/80 backdrop-blur-sm transition-all hover:bg-white hover:text-ink sm:flex cursor-pointer"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => navigateCert(1)}
                  aria-label={isEn ? "Next certificate" : "Siguiente certificado"}
                  className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#14161d]/80 text-white/80 backdrop-blur-sm transition-all hover:bg-white hover:text-ink sm:flex cursor-pointer"
                >
                  ›
                </button>
              </div>

              <div className="flex items-center gap-2 border-t border-white/10 bg-[#14161d] px-4 py-2.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => navigateCert(-1)}
                  aria-label={isEn ? "Previous" : "Anterior"}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-xs text-white/75 hover:bg-white/10 sm:hidden"
                >
                  ←
                </button>

                <div className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto">
                  {certifications.map((c, idx) => {
                    const isCurrent = idx === selectedIndex;
                    return (
                      <button
                        key={c.title}
                        type="button"
                        onClick={() => openCert(idx)}
                        className={`shrink-0 rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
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
                  aria-label={isEn ? "Next" : "Siguiente"}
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
