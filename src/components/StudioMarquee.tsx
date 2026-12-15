"use client";

import { useLanguage } from "@/context/LanguageContext";

const ITEMS = {
  es: [
    "Ingeniería Full Stack",
    "Arquitectura & Sistemas",
    "Data Science & BI",
    "Cloud & DevOps",
    "IA & Machine Learning",
    "Infocod Studio",
  ],
  en: [
    "Full Stack Engineering",
    "System Architecture",
    "Data Science & BI",
    "Cloud & DevOps",
    "AI & Machine Learning",
    "Infocod Studio",
  ],
};

export default function StudioMarquee() {
  const { language } = useLanguage();
  const items = ITEMS[language];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-line/80 bg-white/60 py-5 backdrop-blur-sm select-none sm:py-6 [mask-image:linear-gradient(to_right,transparent_0,black_6%,black_94%,transparent_100%)]"
    >
      <div className="flex w-max">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            className="marquee-track flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
          >
            {items.map((item, idx) => (
              <div key={`${trackIdx}-${item}`} className="flex items-center gap-8 sm:gap-12">
                <span
                  className={`font-display text-base font-semibold tracking-[-0.02em] transition-colors hover:text-indigo sm:text-xl ${
                    idx % 2 === 0 ? "text-ink" : "text-muted/65"
                  }`}
                >
                  {item}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx % 2 === 0 ? "bg-indigo/75" : "bg-emerald"
                  }`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
