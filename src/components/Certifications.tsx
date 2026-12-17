"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./SignatureLine";
import { Magnetic } from "./MotionPrimitives";
import { ScholarOwlBadge } from "./EditorialMascots";
import {
  certifications,
  technicalBadges,
  VENDORS,
  type VendorFilter,
  type CertItem,
} from "@/data/certifications";
import { motion, AnimatePresence } from "framer-motion";
import { useSafeReducedMotion } from "@/hooks/useSafeReducedMotion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

type FilteredEntry = {
  cert: CertItem;
  masterIndex: number;
};

function CredentialInspector({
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
  const reduced = useSafeReducedMotion();
  const counterLabel = `${String(positionInList + 1).padStart(2, "0")} / ${String(totalInList).padStart(2, "0")}`;

  return (
    <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl bg-ink p-6 text-white sm:min-h-[430px] sm:p-8 lg:h-[468px] lg:rounded-none">
      {/* Subtle emerald dot-grid matching Stack showcase */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: "radial-gradient(rgba(0, 214, 125, 0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to bottom right, transparent, #000)",
        }}
      />

      {/* Top metadata bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: cert.brandColor }}
            aria-hidden
          />
          <span className="font-sans text-xs font-semibold uppercase tracking-wide text-white/70">
            {cert.vendor} · {cert.level}
          </span>
          {cert.featured && (
            <span className="rounded-full bg-emerald/15 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-emerald">
              ★ {isEn ? "Featured" : "Destacado"}
            </span>
          )}
        </div>

        <span className="font-sans text-xs font-semibold tabular-nums text-white/55">
          {counterLabel}
        </span>
      </div>

      {/* Zero-shift credential details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={cert.title}
          initial={reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="relative z-10 flex flex-1 flex-col justify-between py-5"
        >
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div
              className={`relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 sm:h-24 sm:w-24 ${
                cert.vendor === "Oracle" ? "bg-black" : "bg-white"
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
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-emerald">
                {cert.area[language]}
              </p>
              <h3 className="mt-1.5 line-clamp-2 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-[26px]">
                {cert.title}
              </h3>
              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-white/75 sm:min-h-[3.9rem]">
                {cert.summary[language]}
              </p>
            </div>
          </div>

          <div className="mt-5 flex min-h-[2.25rem] flex-wrap content-start gap-2">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/15 bg-white/8 px-3 py-1 font-sans text-xs font-medium text-white/90"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom footer actions */}
      <div className="relative z-10 mt-auto flex flex-col-reverse gap-3 border-t border-white/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => onOpenPdf(masterIndex)}
          className="group/open inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-emerald px-5 py-2.5 font-sans text-[13px] font-semibold text-ink transition-colors hover:bg-canary cursor-pointer sm:w-auto"
        >
          <span>{isEn ? "Open official PDF" : "Abrir PDF oficial"}</span>
          <span className="transition-transform duration-300 group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5">
            ↗
          </span>
        </button>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label={isEn ? "Previous credential" : "Credencial anterior"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 font-sans text-sm font-medium text-white transition-colors hover:border-emerald hover:bg-emerald hover:text-ink cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label={isEn ? "Next credential" : "Siguiente credencial"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 font-sans text-sm font-medium text-white transition-colors hover:border-emerald hover:bg-emerald hover:text-ink cursor-pointer"
          >
            →
          </button>
        </div>
      </div>
    </div>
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
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<number, HTMLDivElement | null>>({});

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

  const scrollListToCert = useCallback((masterIdx: number) => {
    const list = listRef.current;
    const item = itemRefs.current[masterIdx];
    if (!list || !item) return;
    const itemTop = item.offsetTop;
    const itemBottom = itemTop + item.offsetHeight;
    const viewTop = list.scrollTop;
    const viewBottom = viewTop + list.clientHeight;
    if (itemTop < viewTop + 8) {
      list.scrollTo({ top: Math.max(0, itemTop - 12), behavior: "smooth" });
    } else if (itemBottom > viewBottom - 8) {
      list.scrollTo({ top: itemBottom - list.clientHeight + 12, behavior: "smooth" });
    }
  }, []);

  const handleStageStep = (delta: number) => {
    if (filteredCerts.length === 0) return;
    const nextPos = (safePos + delta + filteredCerts.length) % filteredCerts.length;
    const nextMasterIdx = filteredCerts[nextPos].masterIndex;
    setFocusedMasterIndex(nextMasterIdx);
    scrollListToCert(nextMasterIdx);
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
            <div className="flex flex-row items-center gap-4 sm:items-end">
              <ScholarOwlBadge />
              <div className="flex flex-col items-start gap-2 pb-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                    {certifications.length}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald" aria-hidden />
                  <span className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
                    {isEn ? "Verified PDFs" : "Certificados"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald/35 bg-emerald/15 px-3 py-1 font-sans text-xs font-semibold text-emerald-deep">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-deep" />
                    5 {isEn ? "Issuers" : "Emisores"}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-line bg-white px-3 py-1 font-sans text-xs font-semibold text-ink">
                    49+ Badges
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Barra superior: Filtros editoriales por emisor + Selector de vista */}
        <div className="mt-10 flex flex-col gap-4 border-b border-line sm:flex-row sm:items-end sm:justify-between">
          <div
            className="no-scrollbar -mx-5 flex flex-nowrap items-center gap-5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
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
                  className={`relative shrink-0 pb-3 font-sans text-sm transition-colors cursor-pointer ${
                    isActive ? "font-semibold text-ink" : "font-medium text-muted hover:text-ink"
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? "bg-emerald/15 text-emerald-deep"
                        : "bg-paper-2 text-muted"
                    }`}
                  >
                    {count}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="cert-vendor-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-emerald-deep"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selector de vista limpio */}
          <div className="mb-2 inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-line bg-paper-2 p-1 sm:self-auto">
            <button
              type="button"
              aria-pressed={viewMode === "showcase"}
              onClick={() => setViewMode("showcase")}
              className={`min-h-[34px] rounded-full px-3.5 font-sans text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "showcase"
                  ? "bg-white text-ink shadow-2xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              {isEn ? "Inspector" : "Detalle"}
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "grid"}
              onClick={() => setViewMode("grid")}
              className={`min-h-[34px] rounded-full px-3.5 font-sans text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white text-ink shadow-2xs"
                  : "text-muted hover:text-ink"
              }`}
            >
              {isEn ? "All grid" : "Lista completa"}
            </button>
          </div>
        </div>

        {/* Vista principal: Inspector Obsidian + Directorio editorial */}
        {viewMode === "showcase" ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-0 lg:border-y lg:border-line">
            <CredentialInspector
              entry={focusedEntry}
              positionInList={safePos}
              totalInList={filteredCerts.length}
              language={language}
              onOpenPdf={openCert}
              onStep={handleStageStep}
            />

            {/* Columna derecha: Directorio editorial sobre superficie blanca sólida */}
            <div className="flex flex-col rounded-2xl border border-line/90 bg-white p-4 sm:p-5 lg:h-[468px] lg:rounded-none lg:border-0 lg:border-l lg:border-line lg:bg-white lg:px-7 lg:py-5">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-ink">
                  {filteredCerts.length} {isEn ? "Credentials" : "Credenciales"}
                </span>
                <span className="font-sans text-xs text-muted">
                  {isEn ? "Select to inspect" : "Selecciona para ver detalle"}
                </span>
              </div>

              <div className="relative flex min-h-0 flex-1 flex-col">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2.5 bg-gradient-to-b from-white to-transparent"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-3.5 bg-gradient-to-t from-white to-transparent"
                />

                <div
                  ref={listRef}
                  role="listbox"
                  aria-label={isEn ? "Certification list" : "Lista de certificaciones"}
                  className="vault-scrollbar min-h-0 max-h-[340px] flex-1 divide-y divide-line/70 overflow-y-auto pr-2 lg:max-h-none"
                >
                  {filteredCerts.map(({ cert, masterIndex }, listIdx) => {
                    const isFocused = masterIndex === focusedEntry.masterIndex;
                    const rowNum = String(listIdx + 1).padStart(2, "0");
                    return (
                      <div
                        key={cert.title}
                        ref={(el) => {
                          itemRefs.current[masterIndex] = el;
                        }}
                        className={`group relative flex items-center gap-2 py-2.5 transition-colors ${
                          isFocused ? "bg-emerald/[0.08]" : "hover:bg-paper-2/80"
                        }`}
                      >
                        {isFocused && (
                          <span
                            aria-hidden
                            className="absolute inset-y-2 left-0 w-[2px] rounded-r-full bg-emerald-deep"
                          />
                        )}

                        <button
                          type="button"
                          role="option"
                          aria-selected={isFocused}
                          onClick={() => setFocusedMasterIndex(masterIndex)}
                          className="flex min-w-0 flex-1 items-center gap-3 pl-3 pr-1 text-left cursor-pointer"
                        >
                          <span
                            className={`w-5 shrink-0 font-display text-xs font-semibold tabular-nums ${
                              isFocused ? "text-emerald-deep" : "text-muted/75"
                            }`}
                          >
                            {rowNum}
                          </span>

                          <div
                            className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border ${
                              cert.vendor === "Oracle" ? "border-black/15 bg-black" : "border-line bg-white"
                            }`}
                          >
                            <Image
                              src={cert.image}
                              alt=""
                              fill
                              quality={90}
                              className={cert.vendor === "Oracle" ? "object-contain p-0.5" : "object-contain p-1"}
                              sizes="72px"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: cert.brandColor }}
                              />
                              <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-muted">
                                {cert.vendor} · {cert.level}
                              </span>
                            </div>
                            <p
                              className={`line-clamp-1 font-display text-sm font-bold ${
                                isFocused ? "text-emerald-deep" : "text-ink"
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
                          className={`mr-1 inline-flex h-8 shrink-0 items-center gap-1 rounded-full border px-2.5 font-sans text-xs font-semibold transition-colors cursor-pointer ${
                            isFocused
                              ? "border-ink bg-ink text-white hover:border-emerald-deep hover:bg-emerald-deep"
                              : "border-line bg-white text-ink/80 group-hover:border-emerald-deep/50 group-hover:text-emerald-deep"
                          }`}
                        >
                          PDF ↗
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-line pt-2.5 font-sans text-xs text-muted">
                <span>
                  {isEn
                    ? `Showing ${filteredCerts.length} of ${certifications.length}`
                    : `Mostrando ${filteredCerts.length} de ${certifications.length}`}
                </span>
                {activeVendor !== "All" && (
                  <button
                    type="button"
                    onClick={() => handleVendorChange("All")}
                    className="font-semibold text-emerald-deep transition-colors hover:text-ink cursor-pointer"
                  >
                    {isEn ? "Show all" : "Ver todos"}
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Vista alternativa: Lista completa en retícula limpia */
          <div className="mt-8 grid min-h-[468px] content-start gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map(({ cert, masterIndex }) => (
              <button
                key={cert.title}
                type="button"
                onClick={() => openCert(masterIndex)}
                className="group relative flex items-center gap-4 rounded-xl border border-line bg-white p-4 text-left transition-colors hover:border-emerald-deep/45 hover:bg-paper-2/40 cursor-pointer"
              >
                <div
                  className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border ${
                    cert.vendor === "Oracle" ? "border-black/10 bg-black" : "border-line bg-paper-2/50"
                  }`}
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    quality={95}
                    className={cert.vendor === "Oracle" ? "object-contain p-0.5" : "object-contain p-1.5"}
                    sizes="120px"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: cert.brandColor }}
                    />
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-muted">
                      {cert.vendor} · {cert.level}
                    </span>
                  </div>
                  <h4 className="mt-1 line-clamp-2 font-display text-[14px] font-bold leading-snug text-ink transition-colors group-hover:text-emerald-deep">
                    {cert.title}
                  </h4>
                </div>

                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper-2/70 font-sans text-xs font-semibold text-muted transition-colors group-hover:border-emerald-deep group-hover:bg-emerald-deep group-hover:text-white"
                >
                  ↗
                </span>
              </button>
            ))}
          </div>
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
                className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1 font-sans text-xs font-medium text-ink transition-colors hover:border-emerald-deep hover:text-emerald-deep cursor-pointer"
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
            className={`marquee-wrapper relative mt-6 flex w-full overflow-hidden rounded-2xl border border-line bg-white py-3 [mask-image:linear-gradient(to_right,transparent_0,black_6%,black_94%,transparent_100%)] ${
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
                    <span className="line-clamp-1 text-center font-sans text-[11px] font-medium text-muted group-hover/badge:text-ink">
                      {badge.title}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-14 rounded-2xl border border-line bg-paper-2/60 p-6 md:mt-16 md:px-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald font-display text-[17px] font-bold text-ink">
                  49+
                </span>
                <div>
                  <p className="font-display text-[17px] font-bold text-ink">
                    {isEn ? "Additional technical badges" : "Insignias técnicas adicionales"}
                  </p>
                  <p className="font-sans text-xs text-muted">
                    {isEn ? "Verified skills in Cloud, AI & Data" : "Habilidades verificadas en Cloud, AI y Datos"}
                  </p>
                </div>
              </div>
              <Magnetic className="w-full sm:w-auto">
                <a
                  href="https://www.credly.com/users/jose-olannnn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-sans text-[13px] font-semibold text-white transition-all duration-300 hover:bg-emerald-deep sm:w-auto"
                >
                  {isEn ? "View all on Credly" : "Ver todas en Credly"} ↗
                </a>
              </Magnetic>
            </div>
          </div>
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
