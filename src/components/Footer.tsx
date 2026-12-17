"use client";

import { navLinksData } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const PALETTE = ["#00d67d", "#4f1bf7", "#ffe44d", "#ffffff"];

export default function Footer() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const navLinks = navLinksData[language];

  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-9 text-white/75 sm:px-6 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2 font-mono text-sm text-white transition-colors hover:text-emerald"
        >
          <span className="h-2 w-2 rounded-full bg-emerald" />
          <span>
            <span className="text-white/45">{"//"}</span> jose_olan<span className="text-emerald">.dev</span>
          </span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="py-1 font-mono text-xs text-white/65 transition-colors hover:text-emerald"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2" aria-hidden>
            {PALETTE.map((c) => (
              <span
                key={c}
                className="h-2.5 w-2.5 rounded-full border border-white/20"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <a
            href="#inicio"
            className="font-mono text-xs font-bold text-emerald transition-opacity hover:opacity-80"
          >
            {isEn ? "Back to top ↑" : "Volver arriba ↑"}
          </a>
        </div>
      </div>

      <p className="mt-7 text-center font-mono text-[11px] text-white/45">
        © {new Date().getFullYear()} Jose Olan · Software, Data &amp; Cloud
      </p>
    </footer>
  );
}
