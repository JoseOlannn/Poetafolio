"use client";

import { useState } from "react";
import { socials } from "@/data/site";
import { Reveal } from "./SignatureLine";
import { Magnetic } from "./MotionPrimitives";
import { WavingMascot } from "./EditorialMascots";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL_ADDRESS = "olanj3531@gmail.com";

export default function Contact() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-24 relative overflow-hidden bg-ink px-5 pt-20 pb-12 text-white sm:px-6 md:pt-28 md:pb-14 md:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 82% 40%, rgba(79, 27, 247, 0.24), transparent 60%), radial-gradient(ellipse at 14% 85%, rgba(0, 214, 125, 0.14), transparent 50%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          {/* Left CTA & Links */}
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-emerald">
                <span className="h-1.5 w-5 rounded-full bg-emerald" />
                06 · {isEn ? "Available for projects" : "Disponible para proyectos"}
              </p>

              <h2 className="mt-5 font-display text-4xl font-bold leading-[0.94] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
                {isEn ? (
                  <>
                    Let&apos;s build <span className="text-emerald">something useful.</span>
                  </>
                ) : (
                  <>
                    Construyamos <span className="text-emerald">algo útil.</span>
                  </>
                )}
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                {isEn
                  ? "If you have an idea, project or problem that could be solved with software, let's talk."
                  : "Si tienes una idea, un proyecto o un problema que pueda resolverse con software, hablemos."}
              </p>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <Magnetic className="block w-full sm:inline-block sm:w-auto">
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3 font-mono text-xs font-bold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-canary sm:w-auto"
                  >
                    <span>{isEn ? "Email me" : "Escríbeme"}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </Magnetic>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {socials.slice(0, 2).map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center border-b border-white/30 py-1 font-mono text-xs font-bold text-white/90 transition-colors hover:border-emerald hover:text-emerald"
                    >
                      {s.label} ↗
                    </a>
                  ))}

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] items-center border-b border-white/30 py-1 font-mono text-xs font-bold text-white/90 transition-colors hover:border-emerald hover:text-emerald cursor-pointer"
                  >
                    {isEn ? "Copy email" : "Copiar correo"}
                  </button>

                  <span aria-live="polite" className="font-mono text-xs font-semibold text-emerald">
                    {copied ? (isEn ? "✓ Email copied" : "✓ Correo copiado") : ""}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Animated Waving Mascot ("Chuy" / Editorial Wolf) */}
          <div className="flex scale-95 items-center justify-center py-2 sm:scale-100">
            <WavingMascot />
          </div>
        </div>
      </div>
    </section>
  );
}
