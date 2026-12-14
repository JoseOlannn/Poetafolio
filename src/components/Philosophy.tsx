"use client";
import { philosophyData } from "@/data/skills";
import { Reveal, Stagger, StaggerItem } from "./SignatureLine";
import { SpotlightCard, TextReveal } from "./MotionPrimitives";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const PHILO_COLORS = ["#00d67d", "#4f1bf7", "#ffe44d", "#11131a"];
const NUM_COLORS = ["#008a52", "#4f1bf7", "#9c7400", "#11131a"];

export default function Philosophy() {
  const { language } = useLanguage();
  const philosophy = philosophyData[language];

  return (
    <section className="border-y border-line/70 bg-paper-2/70 px-5 py-16 sm:px-6 md:py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            <TextReveal>
              {language === "en" ? "What guides every decision" : "Lo que guía cada decisión"}
            </TextReveal>
          </h2>
          <motion.span
            aria-hidden
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            style={{ originX: 0 }}
            className="mt-5 block h-[3px] w-16 rounded-full bg-gradient-to-r from-emerald via-indigo to-canary"
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 md:mt-14" stagger={0.07}>
          {philosophy.map((p, i) => {
            const borderCol = PHILO_COLORS[i % PHILO_COLORS.length];
            const numCol = NUM_COLORS[i % NUM_COLORS.length];
            return (
              <StaggerItem key={p} className="h-full">
                <motion.div
                  whileHover={{ y: -4, rotate: 0.25 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="h-full"
                >
                  <SpotlightCard
                    className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-xs transition-shadow hover:shadow-[0_18px_38px_-24px_rgba(17,19,26,0.2)] sm:p-7"
                    style={{ borderTop: `4px solid ${borderCol}` }}
                  >
                    <span className="font-mono text-sm font-bold" style={{ color: numCol }}>
                      0{i + 1}
                    </span>
                    <p className="font-display mt-6 text-xl font-bold leading-snug text-ink sm:mt-8 sm:text-2xl">
                      {p}
                    </p>
                  </SpotlightCard>
                </motion.div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
