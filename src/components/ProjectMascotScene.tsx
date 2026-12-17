"use client";

import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const INK = "#11131A";

const HALO_BG: Record<Project["accent"], string> = {
  terra: "#FFE44D",
  sage: "#FFE44D",
  mustard: "#FFFFFF",
  ocean: "#FFE44D",
};

function HalftoneHalo({
  patternId,
  fill,
  cx = 170,
  cy = 114,
  r = 68,
}: {
  patternId: string;
  fill: string;
  cx?: number;
  cy?: number;
  r?: number;
}) {
  return (
    <g>
      <defs>
        <pattern id={patternId} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill={INK} fillOpacity="0.14" />
        </pattern>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="3.2" />
      <circle cx={cx} cy={cy} r={r - 2} fill={`url(#${patternId})`} />
    </g>
  );
}

function ComicSparkle({
  x,
  y,
  size = 12,
  fill = "#FFE44D",
  reduced,
  delay = 0,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  reduced: boolean | null;
  delay?: number;
}) {
  return (
    <motion.path
      d={`M${x} ${y - size} L${x + size * 0.28} ${y - size * 0.28} L${x + size} ${y} L${x + size * 0.28} ${y + size * 0.28} L${x} ${y + size} L${x - size * 0.28} ${y + size * 0.28} L${x - size} ${y} L${x - size * 0.28} ${y - size * 0.28} Z`}
      fill={fill}
      stroke={INK}
      strokeWidth="2.2"
      strokeLinejoin="round"
      style={{ transformOrigin: `${x}px ${y}px` }}
      animate={reduced ? undefined : { scale: [1, 1.18, 1], rotate: [0, 8, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

function SceneFrame({
  speech,
  chip,
  children,
}: {
  speech: string;
  chip: string;
  children: ReactNode;
}) {
  return (
    <div className="relative z-10 flex w-full max-w-[330px] flex-col items-center">
      {/* Comic speech bubble */}
      <div className="relative mb-1 rounded-full border-2 border-ink bg-white px-3.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
        {speech}
        <span
          aria-hidden
          className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-ink bg-white"
        />
      </div>

      {/* Centered bold-ink vector illustration */}
      <div className="w-full transition-transform duration-300 group-hover:scale-[1.03]">
        {children}
      </div>

      {/* Compact neo-brutalist technical badge */}
      <span className="-mt-1 rounded-full border-2 border-ink bg-white px-3 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink shadow-[2px_2px_0_#11131A]">
        {chip}
      </span>
    </div>
  );
}

export default function ProjectMascotScene({
  id,
  accent,
}: {
  id: string;
  accent: Project["accent"];
}) {
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const isEn = language === "en";
  const halo = HALO_BG[accent];

  // 1. Acuerdo Social: Perrito Cacaíto + vecina saludando + pin cívico
  if (id === "raices") {
    return (
      <SceneFrame speech={isEn ? "NEIGHBORHOOD MAP!" : "¡MAPA DEL BARRIO!"} chip="GEO + FEED · TABASCO">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-raices" fill={halo} />
          <ComicSparkle x={88} y={62} size={11} fill="#FFFFFF" reduced={reduced} />
          <ComicSparkle x={256} y={70} size={10} fill="#4F1BF7" reduced={reduced} delay={0.6} />

          {/* Plaza ground mound */}
          <path d="M88 182 Q170 156 252 182 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

          {/* Smiling civic neighbor behind plaza (left) */}
          <g>
            {/* Body */}
            <path d="M110 176 C110 144, 152 144, 152 176 Z" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            {/* Hair back */}
            <path d="M108 118 C104 142, 110 152, 118 154 L144 154 C152 152, 158 142, 154 118 Z" fill="#1E1B2E" stroke={INK} strokeWidth="3" />
            {/* Face */}
            <circle cx="131" cy="126" r="19" fill="#F2B88D" stroke={INK} strokeWidth="3.2" />
            <path d="M112 122 C116 105, 146 105, 150 122 C142 114, 120 114, 112 122 Z" fill="#1E1B2E" stroke={INK} strokeWidth="2.8" />
            {/* Eyes blinking */}
            <motion.g
              style={{ transformOrigin: "131px 125px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.95, 0.98, 1] }}
            >
              <circle cx="124" cy="126" r="2.4" fill={INK} />
              <circle cx="138" cy="126" r="2.4" fill={INK} />
            </motion.g>
            <path d="M126 134 Q131 139 136 134" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Floating Map Pin */}
          <motion.g
            animate={reduced ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M236 62 C222 62, 212 73, 212 86 C212 103, 236 124, 236 124 C236 124, 260 103, 260 86 C260 73, 250 62, 236 62 Z"
              fill="#4F1BF7"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <circle cx="236" cy="85" r="8.5" fill="#FFE44D" stroke={INK} strokeWidth="2.8" />
          </motion.g>

          {/* Cute Perrito Cacaíto Mascot (front right/center) */}
          <g>
            {/* Wagging tail */}
            <motion.path
              d="M214 166 C230 158, 236 144, 228 136"
              stroke="#D97706"
              strokeWidth="10"
              strokeLinecap="round"
              style={{ transformOrigin: "214px 166px" }}
              animate={reduced ? undefined : { rotate: [-8, 12, -8] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            />
            <path d="M214 166 C230 158, 236 144, 228 136" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="192" cy="158" rx="24" ry="22" fill="#F59E0B" stroke={INK} strokeWidth="3.2" />
            {/* Emerald Bandana */}
            <path d="M174 142 Q192 152 210 142 L192 162 Z" fill="#00D67D" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            {/* Waving Paw */}
            <motion.g
              style={{ transformOrigin: "172px 150px" }}
              animate={reduced ? undefined : { rotate: [0, -18, 8, -18, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="160" cy="142" rx="9" ry="7" fill="#FDE68A" stroke={INK} strokeWidth="3" transform="rotate(-25 160 142)" />
            </motion.g>
            {/* Paws on ground */}
            <ellipse cx="182" cy="179" rx="8" ry="6" fill="#FDE68A" stroke={INK} strokeWidth="3" />
            <ellipse cx="204" cy="179" rx="8" ry="6" fill="#FDE68A" stroke={INK} strokeWidth="3" />
            {/* Floppy Ears */}
            <ellipse cx="166" cy="118" rx="9" ry="15" fill="#92400E" stroke={INK} strokeWidth="3.2" transform="rotate(14 166 118)" />
            <ellipse cx="218" cy="118" rx="9" ry="15" fill="#92400E" stroke={INK} strokeWidth="3.2" transform="rotate(-14 218 118)" />
            {/* Head */}
            <circle cx="192" cy="118" r="24" fill="#FBBF24" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="192" cy="126" rx="13" ry="9.5" fill="#FEF3C7" stroke={INK} strokeWidth="2.6" />
            <ellipse cx="192" cy="122" rx="4.5" ry="3.2" fill={INK} />
            <path d="M187 129 Q192 134 197 129" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            {/* Blinking Puppy Eyes */}
            <motion.g
              style={{ transformOrigin: "192px 113px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="182" cy="113" r="3.6" fill={INK} />
              <circle cx="183" cy="111.8" r="1.2" fill="#FFFFFF" />
              <circle cx="202" cy="113" r="3.6" fill={INK} />
              <circle cx="203" cy="111.8" r="1.2" fill="#FFFFFF" />
            </motion.g>
            <ellipse cx="175" cy="122" rx="3.5" ry="2" fill="#FB7185" fillOpacity="0.65" />
            <ellipse cx="209" cy="122" rx="3.5" ry="2" fill="#FB7185" fillOpacity="0.65" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 2. TRAXI Pre-Route: Zorrito copiloto con audífonos + mini autobús Aula Móvil
  if (id === "routix") {
    return (
      <SceneFrame speech={isEn ? "SMART ROUTE!" : "¡RUTA SIN TRÁFICO!"} chip="GPS LIVE · GEMINI AI">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-routix" fill={halo} />
          <ComicSparkle x={88} y={64} size={11} fill="#00D67D" reduced={reduced} />
          <ComicSparkle x={256} y={76} size={10} fill="#FFFFFF" reduced={reduced} delay={0.5} />

          {/* Road */}
          <path d="M84 182 H260" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path d="M100 188 H246" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="8 8" strokeLinecap="round" />

          {/* Cute Chibi Mini Bus (right) */}
          <motion.g
            animate={reduced ? undefined : { y: [0, -2.5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="172" y="106" width="84" height="56" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <rect x="180" y="114" width="22" height="18" rx="4" fill="#00D67D" stroke={INK} strokeWidth="2.4" />
            <rect x="208" y="114" width="22" height="18" rx="4" fill="#FFE44D" stroke={INK} strokeWidth="2.4" />
            <rect x="236" y="114" width="14" height="18" rx="4" fill="#C7D2FE" stroke={INK} strokeWidth="2.4" />
            <rect x="172" y="140" width="84" height="9" fill="#4F1BF7" stroke={INK} strokeWidth="2.6" />
            <circle cx="192" cy="166" r="10" fill={INK} />
            <circle cx="192" cy="166" r="4" fill="#FFFFFF" />
            <circle cx="236" cy="166" r="10" fill={INK} />
            <circle cx="236" cy="166" r="4" fill="#FFFFFF" />
            {/* GPS wave */}
            <path d="M210 92 Q216 86 222 92" stroke="#00D67D" strokeWidth="3" strokeLinecap="round" />
            <path d="M204 84 Q216 74 228 84" stroke="#00D67D" strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          {/* Cute Orange Fox Co-pilot with Headphones (left) */}
          <g>
            {/* Bushy tail */}
            <motion.path
              d="M110 164 C90 156, 86 138, 98 130 C106 134, 110 144, 114 156"
              fill="#F97316"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
              style={{ transformOrigin: "110px 164px" }}
              animate={reduced ? undefined : { rotate: [-6, 10, -6] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <ellipse cx="136" cy="156" rx="22" ry="22" fill="#F97316" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="136" cy="160" rx="12" ry="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
            <ellipse cx="124" cy="177" rx="8" ry="6" fill={INK} />
            <ellipse cx="148" cy="177" rx="8" ry="6" fill={INK} />
            {/* Waving paw */}
            <motion.g
              style={{ transformOrigin: "156px 148px" }}
              animate={reduced ? undefined : { rotate: [0, -20, 8, -20, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="166" cy="140" rx="8" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" transform="rotate(-28 166 140)" />
            </motion.g>
            {/* Fox Ears */}
            <polygon points="114,104 110,80 128,94" fill="#F97316" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="158,104 162,80 144,94" fill="#F97316" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            {/* Head */}
            <ellipse cx="136" cy="116" rx="26" ry="22" fill="#F97316" stroke={INK} strokeWidth="3.2" />
            <path d="M111 118 Q136 112 161 118 C158 134, 144 138, 136 138 C128 138, 114 134, 111 118 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            {/* Headphones */}
            <path d="M108 112 C108 86, 164 86, 164 112" stroke="#4F1BF7" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <rect x="102" y="106" width="10" height="16" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            <rect x="160" y="106" width="10" height="16" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            {/* Blinking Eyes & Nose */}
            <motion.g
              style={{ transformOrigin: "136px 114px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="126" cy="114" r="3.4" fill={INK} />
              <circle cx="127" cy="112.8" r="1.2" fill="#FFFFFF" />
              <circle cx="146" cy="114" r="3.4" fill={INK} />
              <circle cx="147" cy="112.8" r="1.2" fill="#FFFFFF" />
            </motion.g>
            <polygon points="133,121 139,121 136,125" fill={INK} />
            <path d="M131 128 Q136 132 141 128" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 3. IT Engine Lab: Gatito-bot arquitecto con lentes + escudo verde ✓
  if (id === "it-engine") {
    return (
      <SceneFrame speech={isEn ? "7 GATES PASS!" : "¡7 GATES EN PASS!"} chip="33 ROLES · 17 AGENTS">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-it" fill={halo} />
          <ComicSparkle x={88} y={66} size={12} fill="#00D67D" reduced={reduced} />
          <ComicSparkle x={254} y={68} size={11} fill="#4F1BF7" reduced={reduced} delay={0.4} />

          {/* Floating Shield with Checkmark */}
          <motion.g
            animate={reduced ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M236 92 L262 100 V122 C262 136, 236 148, 236 148 C236 148, 210 136, 210 122 V100 Z"
              fill="#00D67D"
              stroke={INK}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M226 120 L233 127 L247 112" stroke={INK} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>

          {/* Cute Chibi Cat-Bot Architect */}
          <g>
            {/* Tail */}
            <motion.path
              d="M132 166 C112 162, 108 144, 118 136"
              stroke="#4F1BF7"
              strokeWidth="8"
              strokeLinecap="round"
              style={{ transformOrigin: "132px 166px" }}
              animate={reduced ? undefined : { rotate: [-8, 10, -8] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <path d="M132 166 C112 162, 108 144, 118 136" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            {/* Body */}
            <rect x="136" y="138" width="56" height="44" rx="20" fill="#272B3F" stroke={INK} strokeWidth="3.2" />
            <rect x="150" y="148" width="28" height="20" rx="8" fill="#4F1BF7" stroke={INK} strokeWidth="2.6" />
            <circle cx="164" cy="158" r="4" fill="#00D67D" />
            {/* Feet */}
            <ellipse cx="148" cy="184" rx="10" ry="6" fill="#00D67D" stroke={INK} strokeWidth="3" />
            <ellipse cx="180" cy="184" rx="10" ry="6" fill="#00D67D" stroke={INK} strokeWidth="3" />
            {/* Waving Paw */}
            <motion.g
              style={{ transformOrigin: "190px 148px" }}
              animate={reduced ? undefined : { rotate: [0, -22, 10, -22, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="204" cy="138" rx="9" ry="7" fill="#3B4260" stroke={INK} strokeWidth="3" transform="rotate(-32 204 138)" />
            </motion.g>

            {/* Cat-Bot Ears & Antenna */}
            <line x1="164" y1="86" x2="164" y2="72" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="164" cy="70" r="5" fill="#00D67D" stroke={INK} strokeWidth="2.6" />
            <polygon points="136,98 130,74 152,88" fill="#272B3F" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="192,98 198,74 176,88" fill="#272B3F" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            {/* Head */}
            <ellipse cx="164" cy="112" rx="30" ry="25" fill="#272B3F" stroke={INK} strokeWidth="3.2" />
            {/* Visor Screen Face */}
            <rect x="140" y="98" width="48" height="26" rx="12" fill={INK} stroke="#4F1BF7" strokeWidth="2.4" />
            {/* Glowing Emerald Blinking Eyes */}
            <motion.g
              style={{ transformOrigin: "164px 111px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="153" cy="111" r="4.5" fill="#00D67D" />
              <circle cx="175" cy="111" r="4.5" fill="#00D67D" />
            </motion.g>
            {/* Round Glasses Rim */}
            <circle cx="153" cy="111" r="8" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="175" cy="111" r="8" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="161" y1="111" x2="167" y2="111" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M160 119 Q164 122 168 119" stroke="#00D67D" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 4. CommunityLab: Búho con lentes + dos amigos en colina + burbujas de chat
  if (id === "communitylab") {
    return (
      <SceneFrame speech={isEn ? "ACTIVE COMMUNITY!" : "¡COMUNIDAD ACTIVA!"} chip="FOROS · REALTIME">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-comm" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" reduced={reduced} />
          <ComicSparkle x={256} y={70} size={11} fill="#4F1BF7" reduced={reduced} delay={0.5} />

          {/* Emerald Hill */}
          <path d="M90 182 Q170 144 250 182 Z" fill="#00D67D" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

          {/* Two Cheerful Community Friends (left & center) */}
          <g>
            <path d="M108 174 C108 148, 142 148, 142 174 Z" fill="#4F1BF7" stroke={INK} strokeWidth="3" />
            <circle cx="125" cy="130" r="16" fill="#F5C097" stroke={INK} strokeWidth="3" />
            <path d="M109 126 C111 112, 139 112, 141 126 C133 120, 117 120, 109 126 Z" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <circle cx="120" cy="130" r="2.2" fill={INK} />
            <circle cx="130" cy="130" r="2.2" fill={INK} />
            <path d="M121 136 Q125 140 129 136" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <g>
            <path d="M148 174 C148 148, 182 148, 182 174 Z" fill="#FFE44D" stroke={INK} strokeWidth="3" />
            <circle cx="165" cy="130" r="16" fill="#E3A579" stroke={INK} strokeWidth="3" />
            <circle cx="155" cy="116" r="7" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <circle cx="166" cy="113" r="8" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <circle cx="176" cy="117" r="7" fill="#1E1B2E" stroke={INK} strokeWidth="2.6" />
            <circle cx="160" cy="130" r="2.2" fill={INK} />
            <circle cx="170" cy="130" r="2.2" fill={INK} />
            <path d="M161 136 Q165 140 169 136" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Cute Messenger Owl Mascot wearing glasses (right) */}
          <motion.g
            animate={reduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
          >
            <ellipse cx="218" cy="144" rx="26" ry="30" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="218" cy="152" rx="16" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            {/* Ear tufts */}
            <polygon points="196,118 190,104 206,112" fill="#4F1BF7" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            <polygon points="240,118 246,104 230,112" fill="#4F1BF7" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            {/* Glasses & Eyes */}
            <circle cx="208" cy="128" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <circle cx="228" cy="128" r="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <line x1="218" y1="128" x2="218" y2="128" stroke={INK} strokeWidth="2.8" />
            <motion.g
              style={{ transformOrigin: "218px 128px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.1, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="208" cy="128" r="3.4" fill={INK} />
              <circle cx="228" cy="128" r="3.4" fill={INK} />
            </motion.g>
            <polygon points="214,133 222,133 218,139" fill="#F59E0B" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            {/* Flapping wing */}
            <motion.ellipse
              cx="190"
              cy="148"
              rx="7"
              ry="14"
              fill="#3B12B8"
              stroke={INK}
              strokeWidth="2.8"
              style={{ transformOrigin: "194px 140px" }}
              animate={reduced ? undefined : { rotate: [0, 18, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.g>
        </svg>
      </SceneFrame>
    );
  }

  // 5. Fucho (wc-prediction): Cachorrito de tigre con jersey índigo y balón
  if (id === "wc-prediction") {
    return (
      <SceneFrame speech={isEn ? "68% WIN PROB!" : "¡68% PROBABILIDAD!"} chip="XGBOOST · ELO · SHAP">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-wc" fill={halo} />
          <ComicSparkle x={88} y={64} size={11} fill="#FFFFFF" reduced={reduced} />
          <ComicSparkle x={256} y={70} size={12} fill="#4F1BF7" reduced={reduced} delay={0.4} />

          {/* Ground arc */}
          <path d="M98 182 Q170 164 244 182 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />

          {/* Bouncing Soccer Ball (right) */}
          <motion.g
            animate={reduced ? undefined : { y: [0, -8, 0], rotate: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "234px 158px" }}
          >
            <circle cx="234" cy="158" r="20" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <polygon points="234,148 242,154 239,164 229,164 226,154" fill={INK} />
            <path d="M234 138 V148 M252 152 L242 154 M246 174 L239 164 M222 174 L229 164 M216 152 L226 154" stroke={INK} strokeWidth="2.4" />
          </motion.g>

          {/* Cute Striped Tiger Cub Mascot in Indigo Jersey */}
          <g>
            <motion.path
              d="M126 164 C106 156, 102 140, 114 132"
              stroke="#F97316"
              strokeWidth="9"
              strokeLinecap="round"
              style={{ transformOrigin: "126px 164px" }}
              animate={reduced ? undefined : { rotate: [-8, 12, -8] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <path d="M126 164 C106 156, 102 140, 114 132" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            {/* Indigo Jersey Body */}
            <ellipse cx="154" cy="156" rx="25" ry="24" fill="#4F1BF7" stroke={INK} strokeWidth="3.2" />
            <path d="M144 134 L154 143 L164 134" stroke="#FFE44D" strokeWidth="3" strokeLinecap="round" />
            {/* Raised cheering arms */}
            <motion.g
              style={{ transformOrigin: "176px 146px" }}
              animate={reduced ? undefined : { rotate: [0, -18, 8, -18, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="188" cy="136" rx="9" ry="7" fill="#FB923C" stroke={INK} strokeWidth="3" transform="rotate(-30 188 136)" />
            </motion.g>
            <ellipse cx="124" cy="140" rx="9" ry="7" fill="#FB923C" stroke={INK} strokeWidth="3" transform="rotate(30 124 140)" />
            <ellipse cx="140" cy="179" rx="9" ry="6" fill="#FED7AA" stroke={INK} strokeWidth="3" />
            <ellipse cx="168" cy="179" rx="9" ry="6" fill="#FED7AA" stroke={INK} strokeWidth="3" />
            {/* Tiger Ears */}
            <circle cx="132" cy="94" r="9" fill="#FB923C" stroke={INK} strokeWidth="3" />
            <circle cx="176" cy="94" r="9" fill="#FB923C" stroke={INK} strokeWidth="3" />
            {/* Head */}
            <circle cx="154" cy="114" r="26" fill="#FB923C" stroke={INK} strokeWidth="3.2" />
            {/* Tiger Stripes */}
            <path d="M154 88 V97 M145 91 L148 97 M163 91 L160 97" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M129 114 H136 M172 114 H179" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="154" cy="123" rx="14" ry="9" fill="#FFF7ED" stroke={INK} strokeWidth="2.6" />
            <polygon points="150,119 158,119 154,123" fill={INK} />
            <path d="M148 126 Q154 132 160 126" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <motion.g
              style={{ transformOrigin: "154px 110px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 3.9, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="143" cy="110" r="3.6" fill={INK} />
              <circle cx="144" cy="108.8" r="1.2" fill="#FFFFFF" />
              <circle cx="165" cy="110" r="3.6" fill={INK} />
              <circle cx="166" cy="108.8" r="1.2" fill="#FFFFFF" />
            </motion.g>
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 6. DataSPilot: Shiba Inu piloto con goggles señalando barras KPI ascendentes
  if (id === "dataspilot") {
    return (
      <SceneFrame speech={isEn ? "+34% AI ROI!" : "¡+34% ROI CON IA!"} chip="ERP · BI · AI COPILOT">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-dp" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" reduced={reduced} />
          <ComicSparkle x={256} y={68} size={11} fill="#FFFFFF" reduced={reduced} delay={0.4} />

          {/* Bold-Ink KPI Chart Board (right) */}
          <g>
            <rect x="192" y="96" width="66" height="82" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <rect x="202" y="144" width="12" height="24" rx="4" fill="#CBD5E1" stroke={INK} strokeWidth="2.4" />
            <rect x="219" y="128" width="12" height="40" rx="4" fill="#4F1BF7" stroke={INK} strokeWidth="2.4" />
            <motion.rect
              x="236"
              y="112"
              width="12"
              height="56"
              rx="4"
              fill="#00D67D"
              stroke={INK}
              strokeWidth="2.4"
              animate={reduced ? undefined : { y: [112, 108, 112], height: [56, 60, 56] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <path d="M202 124 L224 114 L244 102" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Cute Shiba Inu Pilot Mascot with Aviator Goggles (left) */}
          <g>
            <ellipse cx="144" cy="156" rx="24" ry="24" fill="#F59E0B" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="144" cy="161" rx="14" ry="15" fill="#FFFBEB" stroke={INK} strokeWidth="2.4" />
            {/* Emerald scarf */}
            <path d="M124 138 Q144 146 164 138 L158 148 Q144 153 128 148 Z" fill="#00D67D" stroke={INK} strokeWidth="2.6" />
            {/* Pointing Paw */}
            <motion.g
              style={{ transformOrigin: "166px 146px" }}
              animate={reduced ? undefined : { rotate: [0, -12, 4, -12, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="178" cy="142" rx="10" ry="6.5" fill="#FFFBEB" stroke={INK} strokeWidth="3" transform="rotate(-14 178 142)" />
            </motion.g>
            <ellipse cx="132" cy="179" rx="8" ry="6" fill="#FFFBEB" stroke={INK} strokeWidth="3" />
            <ellipse cx="156" cy="179" rx="8" ry="6" fill="#FFFBEB" stroke={INK} strokeWidth="3" />
            {/* Pointy Shiba Ears */}
            <polygon points="122,102 118,78 136,92" fill="#F59E0B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="166,102 170,78 152,92" fill="#F59E0B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            {/* Head & Cream Cheeks */}
            <circle cx="144" cy="114" r="26" fill="#F59E0B" stroke={INK} strokeWidth="3.2" />
            <path d="M119 118 Q144 112 169 118 C166 135, 154 140, 144 140 C134 140, 122 135, 119 118 Z" fill="#FFFBEB" stroke={INK} strokeWidth="2.6" />
            {/* Electric-Indigo Aviator Goggles */}
            <rect x="122" y="92" width="19" height="12" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            <rect x="147" y="92" width="19" height="12" rx="5" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
            <line x1="141" y1="98" x2="147" y2="98" stroke={INK} strokeWidth="2.8" />
            {/* Eyes & Snout */}
            <motion.g
              style={{ transformOrigin: "144px 115px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="134" cy="115" r="3.4" fill={INK} />
              <circle cx="154" cy="115" r="3.4" fill={INK} />
            </motion.g>
            <ellipse cx="144" cy="122" rx="4.5" ry="3.2" fill={INK} />
            <path d="M139 128 Q144 132 149 128" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 7. Plataforma ML (mini-ml): Gatito científico con lentes junto a curva ML brillante
  if (id === "mini-ml") {
    return (
      <SceneFrame speech={isEn ? "94.2% ACCURACY!" : "¡94.2% PRECISIÓN!"} chip="SCIKIT-LEARN · AUTOML">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-ml" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" reduced={reduced} />
          <ComicSparkle x={256} y={70} size={11} fill="#4F1BF7" reduced={reduced} delay={0.5} />

          {/* ML Curve Panel (right) */}
          <g>
            <rect x="190" y="96" width="68" height="76" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <path d="M200 156 C212 152, 218 128, 228 130 S242 114, 248 110" stroke="#4F1BF7" strokeWidth="3.6" strokeLinecap="round" />
            <motion.circle
              cx="248"
              cy="110"
              r="6"
              fill="#00D67D"
              stroke={INK}
              strokeWidth="2.6"
              animate={reduced ? undefined : { scale: [1, 1.25, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "248px 110px" }}
            />
          </g>

          {/* Cute Gray Tuxedo Kitten Scientist with Round Glasses (left) */}
          <g>
            <motion.path
              d="M122 164 C102 158, 98 140, 108 132"
              stroke="#64748B"
              strokeWidth="8"
              strokeLinecap="round"
              style={{ transformOrigin: "122px 164px" }}
              animate={reduced ? undefined : { rotate: [-8, 12, -8] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            />
            <path d="M122 164 C102 158, 98 140, 108 132" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <ellipse cx="146" cy="156" rx="23" ry="23" fill="#64748B" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="146" cy="160" rx="13" ry="15" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="134" cy="178" rx="8" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <ellipse cx="158" cy="178" rx="8" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <motion.g
              style={{ transformOrigin: "166px 146px" }}
              animate={reduced ? undefined : { rotate: [0, -18, 6, -18, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="178" cy="138" rx="8.5" ry="6.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" transform="rotate(-24 178 138)" />
            </motion.g>
            {/* Kitten Ears */}
            <polygon points="124,102 120,78 138,92" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="168,102 172,78 154,92" fill="#64748B" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
            {/* Head */}
            <circle cx="146" cy="114" r="25" fill="#64748B" stroke={INK} strokeWidth="3.2" />
            <path d="M126 122 C132 114, 160 114, 166 122 C164 134, 154 139, 146 139 C138 139, 128 134, 126 122 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            {/* Glasses */}
            <circle cx="136" cy="114" r="8" fill="#FFFFFF" fillOpacity="0.25" stroke={INK} strokeWidth="2.6" />
            <circle cx="156" cy="114" r="8" fill="#FFFFFF" fillOpacity="0.25" stroke={INK} strokeWidth="2.6" />
            <line x1="144" y1="114" x2="148" y2="114" stroke={INK} strokeWidth="2.6" />
            <motion.g
              style={{ transformOrigin: "146px 114px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 3.7, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="136" cy="114" r="3.2" fill={INK} />
              <circle cx="156" cy="114" r="3.2" fill={INK} />
            </motion.g>
            <polygon points="143,121 149,121 146,125" fill="#FB7185" />
            <path d="M141 128 Q146 132 151 128" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 8. Agenda+: Osito ágil con nota amarilla + tablero Kanban
  if (id === "agenda") {
    return (
      <SceneFrame speech={isEn ? "SPRINT ON TRACK!" : "¡SPRINT AL DÍA!"} chip="SCRUM · KANBAN">
        <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
          <HalftoneHalo patternId="ht-ag" fill={halo} />
          <ComicSparkle x={88} y={66} size={11} fill="#00D67D" reduced={reduced} />
          <ComicSparkle x={256} y={70} size={11} fill="#4F1BF7" reduced={reduced} delay={0.5} />

          {/* Bold-Ink Mini Kanban Board (right) */}
          <g>
            <rect x="192" y="96" width="66" height="78" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            <rect x="200" y="106" width="14" height="58" rx="4" fill="#EEF0FA" />
            <rect x="218" y="106" width="14" height="58" rx="4" fill="#EEF0FA" />
            <rect x="236" y="106" width="14" height="58" rx="4" fill="#EEF0FA" />
            <rect x="202" y="112" width="10" height="14" rx="3" fill="#4F1BF7" stroke={INK} strokeWidth="1.8" />
            <rect x="220" y="122" width="10" height="16" rx="3" fill="#FFE44D" stroke={INK} strokeWidth="1.8" />
            <rect x="238" y="110" width="10" height="18" rx="3" fill="#00D67D" stroke={INK} strokeWidth="1.8" />
          </g>

          {/* Cheerful Brown Bear Cub Mascot holding Checklist Badge */}
          <g>
            <ellipse cx="144" cy="156" rx="25" ry="24" fill="#B46A39" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="144" cy="160" rx="14" ry="15" fill="#FDE6C4" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="130" cy="179" rx="9" ry="6" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            <ellipse cx="158" cy="179" rx="9" ry="6" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            {/* Waving paw with Emerald Checkmark Badge */}
            <motion.g
              style={{ transformOrigin: "168px 146px" }}
              animate={reduced ? undefined : { rotate: [0, -14, 6, -14, 0] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
            >
              <circle cx="182" cy="136" r="12" fill="#00D67D" stroke={INK} strokeWidth="2.8" />
              <path d="M177 136 L181 140 L188 132" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>
            {/* Round Bear Ears */}
            <circle cx="124" cy="94" r="9.5" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            <circle cx="124" cy="94" r="4.5" fill="#FDE6C4" />
            <circle cx="164" cy="94" r="9.5" fill="#8C4A22" stroke={INK} strokeWidth="3" />
            <circle cx="164" cy="94" r="4.5" fill="#FDE6C4" />
            {/* Head */}
            <circle cx="144" cy="114" r="25" fill="#B46A39" stroke={INK} strokeWidth="3.2" />
            <ellipse cx="144" cy="121" rx="13" ry="9" fill="#FDE6C4" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="144" cy="117" rx="4.5" ry="3.2" fill={INK} />
            <path d="M139 124 Q144 128 149 124" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <motion.g
              style={{ transformOrigin: "144px 110px" }}
              animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.3, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
            >
              <circle cx="134" cy="110" r="3.4" fill={INK} />
              <circle cx="154" cy="110" r="3.4" fill={INK} />
            </motion.g>
          </g>
        </svg>
      </SceneFrame>
    );
  }

  // 9. Wattio: Ardillita electricista con casco amarillo sosteniendo foco encendido
  return (
    <SceneFrame speech={isEn ? "100% OFFLINE!" : "¡100% OFFLINE!"} chip="SQLITE · COTIZADOR">
      <svg viewBox="0 0 340 215" preserveAspectRatio="xMidYMid meet" className="h-auto w-full" fill="none" aria-hidden="true">
        <HalftoneHalo patternId="ht-wt" fill={halo} />
        <ComicSparkle x={88} y={66} size={11} fill="#00D67D" reduced={reduced} />
        <ComicSparkle x={256} y={70} size={12} fill="#FFFFFF" reduced={reduced} delay={0.5} />

        {/* Glowing Lightbulb & Lightning Spark (right) */}
        <motion.g
          animate={reduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="228" cy="126" r="18" fill="#FFE44D" stroke={INK} strokeWidth="3.2" />
          <rect x="220" y="142" width="16" height="10" rx="3" fill="#4F1BF7" stroke={INK} strokeWidth="2.8" />
          <polygon points="229,115 222,126 228,126 226,135 235,123 229,123" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </motion.g>

        {/* Cute Fluffy Squirrel Electrician Mascot wearing Hard Hat */}
        <g>
          {/* Big Curled Bushy Tail */}
          <motion.path
            d="M126 170 C90 164, 82 114, 108 98 C122 92, 130 106, 120 118"
            stroke="#EA580C"
            strokeWidth="22"
            strokeLinecap="round"
            style={{ transformOrigin: "126px 170px" }}
            animate={reduced ? undefined : { rotate: [-4, 6, -4] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d="M126 170 C90 164, 82 114, 108 98" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="154" cy="156" rx="22" ry="23" fill="#F97316" stroke={INK} strokeWidth="3.2" />
          <ellipse cx="156" cy="160" rx="12" ry="14" fill="#FFEDD5" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="144" cy="178" rx="8" ry="6" fill="#FFEDD5" stroke={INK} strokeWidth="3" />
          <ellipse cx="168" cy="178" rx="8" ry="6" fill="#FFEDD5" stroke={INK} strokeWidth="3" />
          {/* Reaching paw */}
          <motion.g
            style={{ transformOrigin: "172px 146px" }}
            animate={reduced ? undefined : { rotate: [0, -14, 4, -14, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          >
            <ellipse cx="188" cy="138" rx="9" ry="6.5" fill="#FFEDD5" stroke={INK} strokeWidth="2.8" transform="rotate(-18 188 138)" />
          </motion.g>
          {/* Ears & Head */}
          <polygon points="136,102 132,80 148,94" fill="#F97316" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <polygon points="172,102 176,80 160,94" fill="#F97316" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="154" cy="116" r="24" fill="#F97316" stroke={INK} strokeWidth="3.2" />
          <ellipse cx="162" cy="122" rx="11" ry="8" fill="#FFEDD5" stroke={INK} strokeWidth="2.2" />
          {/* Hard Hat */}
          <path d="M132 102 C132 82, 176 82, 176 102 Z" fill="#FFE44D" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x="128" y="98" width="52" height="7" rx="3.5" fill="#F59E0B" stroke={INK} strokeWidth="2.6" />
          {/* Eyes & Snout */}
          <motion.g
            style={{ transformOrigin: "154px 114px" }}
            animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
          >
            <circle cx="145" cy="114" r="3.4" fill={INK} />
            <circle cx="164" cy="114" r="3.4" fill={INK} />
          </motion.g>
          <circle cx="169" cy="120" r="3.2" fill={INK} />
          <path d="M156 125 Q162 129 167 125" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    </SceneFrame>
  );
}
