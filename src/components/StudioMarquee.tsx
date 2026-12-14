"use client";

import { useLanguage } from "@/context/LanguageContext";

const ITEMS = {
  es: [
    "FULL STACK ENGINEERING",
    "DATA SCIENCE & BI",
    "CLOUD & DEVOPS",
    "AI & MACHINE LEARNING",
    "SYSTEM DESIGN",
    "INFOCOD STUDIO",
    "REACT · NEXT.JS · NESTJS · PYTHON",
  ],
  en: [
    "FULL STACK ENGINEERING",
    "DATA SCIENCE & BI",
    "CLOUD & DEVOPS",
    "AI & MACHINE LEARNING",
    "SYSTEM DESIGN",
    "INFOCOD STUDIO",
    "REACT · NEXT.JS · NESTJS · PYTHON",
  ],
};

export default function StudioMarquee() {
  const { language } = useLanguage();
  const items = ITEMS[language];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-ink bg-ink py-3.5 text-white select-none"
    >
      <div className="flex w-max">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            className="marquee-track flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9"
          >
            {items.map((item, idx) => (
              <div key={`${trackIdx}-${item}`} className="flex items-center gap-7 sm:gap-9">
                <span className="font-mono text-xs font-semibold tracking-[0.18em] text-white/90 sm:text-[13px]">
                  {item}
                </span>
                <span
                  className={`text-sm ${idx % 2 === 0 ? "text-emerald" : "text-canary"}`}
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
