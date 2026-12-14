"use client";

import { useState } from "react";
import { socials } from "@/data/site";
import { Reveal, Stagger, StaggerItem } from "./SignatureLine";
import { Magnetic, SpotlightCard } from "./MotionPrimitives";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL_ADDRESS = "olanj3531@gmail.com";

function IconGithub() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2ZM.5 22.5V9h5v13.5H.5ZM9 9h4.8v1.85h.07c.67-1.2 2.3-2.47 4.73-2.47C24 8.38 24 12 24 15.06V22.5h-5v-6.63c0-1.58-.03-3.62-2.2-3.62-2.2 0-2.54 1.72-2.54 3.5v6.75H9V9Z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function iconFor(label: string) {
  if (label === "GitHub") return <IconGithub />;
  if (label === "LinkedIn") return <IconLinkedIn />;
  return <IconMail />;
}

export default function Contact() {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="scroll-mt-24 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SpotlightCard className="relative rounded-3xl border border-line bg-white p-6 text-center shadow-[0_24px_64px_-32px_rgba(17,19,26,0.18)] sm:p-12 md:p-14">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald/15 blur-2xl"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-indigo/12 blur-2xl"
            />

            <p className="eyebrow flex items-center justify-center gap-2">
              <span className="font-semibold text-indigo">{"//"}</span> 09 · {language === "en" ? "Contact" : "Contacto"}
            </p>
            <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              {language === "en" ? (
                <>
                  Shall we build <span className="text-indigo">something?</span>
                </>
              ) : (
                <>
                  ¿Construimos <span className="text-indigo">algo juntos?</span>
                </>
              )}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {language === "en"
                ? "If you have an idea, project or problem that can be turned into software, let's talk."
                : "Si tienes una idea, proyecto o problema que pueda convertirse en software, hablemos."}
            </p>

            <Stagger className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5" stagger={0.07}>
              {socials.map((s) => (
                <StaggerItem key={s.label} className="w-full sm:w-auto">
                  <Magnetic className="w-full sm:w-auto">
                    <motion.a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                      className="group flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-ink/15 bg-white px-6 py-3 font-mono text-sm font-medium text-ink transition-all duration-300 hover:border-indigo hover:bg-indigo hover:text-white hover:shadow-[0_14px_28px_-14px_rgba(79,27,247,0.45)] sm:w-auto"
                    >
                      <span className="text-muted transition-colors group-hover:text-white">
                        {iconFor(s.label)}
                      </span>
                      {s.label}
                    </motion.a>
                  </Magnetic>
                </StaggerItem>
              ))}

              <StaggerItem className="w-full sm:w-auto">
                <Magnetic className="w-full sm:w-auto">
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border px-6 py-3 font-mono text-sm font-medium transition-all duration-300 sm:w-auto ${
                      copied
                        ? "border-emerald bg-emerald text-ink"
                        : "border-line bg-paper-2 text-ink hover:border-emerald hover:bg-emerald/15"
                    }`}
                  >
                    {copied ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                    <span>
                      {copied
                        ? language === "en"
                          ? "Email copied!"
                          : "¡Correo copiado!"
                        : language === "en"
                          ? "Copy email"
                          : "Copiar correo"}
                    </span>
                  </motion.button>
                </Magnetic>
              </StaggerItem>
            </Stagger>

            <p className="mt-10 break-all font-mono text-xs text-muted">
              <span className="font-semibold text-emerald-deep">{"//"}</span> {EMAIL_ADDRESS} · let&apos;s build something.
            </p>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
