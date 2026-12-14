"use client";
import { navLinksData } from "@/data/site";
import { useLanguage } from "@/context/LanguageContext";

const PALETTE = ["#00d67d", "#4f1bf7", "#ffe44d", "#11131a"];

export default function Footer() {
  const { language } = useLanguage();
  const navLinks = navLinksData[language];

  return (
    <footer className="border-t border-line bg-white/95 px-5 py-12 backdrop-blur-sm sm:px-6 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <a
          href="#inicio"
          className="inline-flex items-center gap-2 font-mono text-sm text-ink transition-colors hover:text-indigo"
        >
          <span className="h-2 w-2 rounded-full bg-emerald" />
          <span>
            <span className="text-muted">{"//"}</span> jose_olan<span className="text-indigo">.dev</span>
          </span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="py-1 font-mono text-[13px] text-muted transition-colors hover:text-indigo"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2" aria-hidden>
          {PALETTE.map((c) => (
            <span
              key={c}
              className="h-3 w-3 rounded-full border border-ink/10 transition-transform duration-300 hover:scale-125"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
      <p className="mt-8 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} Jose Olan —{" "}
        {language === "en" ? "Built with code, data, and purpose." : "Hecho con código, datos y propósito."}
      </p>
    </footer>
  );
}
