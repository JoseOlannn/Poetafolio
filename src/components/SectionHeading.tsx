"use client";
import { motion } from "framer-motion";
import { Reveal } from "./SignatureLine";
import { TextReveal } from "./MotionPrimitives";

export default function SectionHeading({
  index,
  label,
  title,
  intro,
  align = "left",
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  hideEyebrow?: boolean;
}) {
  return (
    <Reveal
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p
        className={`eyebrow flex items-center gap-2 ${align === "center" ? "justify-center" : ""}`}
      >
        <span className="font-semibold text-indigo">{"//"}</span>
        <span>
          {index} · {label}
        </span>
      </p>
      <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        <TextReveal>{title}</TextReveal>
      </h2>
      <motion.span
        aria-hidden
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.14 }}
        style={{ originX: align === "center" ? 0.5 : 0 }}
        className={`mt-5 block h-[3px] w-16 rounded-full bg-gradient-to-r from-emerald via-indigo to-canary ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
      {intro && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>
      )}
    </Reveal>
  );
}
