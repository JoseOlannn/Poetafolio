"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/data/projects";
import TechIcon from "./TechIcon";
import { useLanguage } from "@/context/LanguageContext";

export default function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { language } = useLanguage();
  const isEn = language === "en";

  useEffect(() => {
    if (!project) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line bg-white text-ink shadow-[0_32px_90px_-20px_rgba(17,19,26,0.65)] sm:rounded-3xl"
          >
            {/* Header */}
            <div className="relative border-b border-line bg-paper-2/70 p-5 pr-14 sm:p-9 sm:pr-20">
              <button
                type="button"
                onClick={onClose}
                aria-label={isEn ? "Close project details" : "Cerrar detalles del proyecto"}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink font-mono text-lg text-white transition-colors hover:bg-indigo cursor-pointer sm:right-5 sm:top-5"
              >
                ×
              </button>

              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-indigo">
                {project.subtitle}
              </p>
              <h2
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                {project.name}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-9">
              <h3 className="font-display text-lg font-bold text-ink">
                {isEn ? "Key capabilities" : "Características principales"}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-deep" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 font-display text-lg font-bold text-ink">
                {isEn ? "Technologies" : "Tecnologías"}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="chip">
                    <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                {project.links.length > 0 ? (
                  <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                    {project.links.map((link, i) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          i === 0
                            ? "inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-indigo sm:w-auto"
                            : "inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-line px-5 py-2.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-indigo hover:text-indigo sm:w-auto"
                        }
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                    <span className="h-2 w-2 rounded-full bg-muted/60" />
                    {isEn ? "Private / In active development" : "Proyecto privado / En desarrollo"}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
